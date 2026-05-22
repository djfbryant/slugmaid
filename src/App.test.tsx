import { fireEvent, render, screen, within } from "@testing-library/react";
import { waitFor } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { createLocalDiagramStore } from "./localDiagramStore";
import type { MermaidRenderer } from "./mermaidRenderer";

describe("Workspace", () => {
  beforeEach(async () => {
    localStorage.clear();
    await indexedDB.deleteDatabase("Slugmaid");
  });

  it("opens directly into the Workspace with core tool regions", () => {
    render(<App />);

    expect(
      screen.getByRole("application", { name: /slugmaid workspace/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("banner", { name: /tool chrome/i })).toBeInTheDocument();
    expect(screen.getByRole("complementary", { name: /diagram library/i })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: /rendered diagram/i })).toBeInTheDocument();
    expect(screen.getByRole("complementary", { name: /source panel/i })).toBeInTheDocument();
  });

  it("uses CodeMirror in the Source Panel and renders valid Mermaid Source", async () => {
    const renderer: MermaidRenderer = {
      version: "11.0.0-test",
      render: vi.fn(async () => ({
        svg: '<svg role="img" aria-label="Rendered test diagram"><text>Rendered Mermaid</text></svg>',
      })),
    };

    render(<App mermaidRenderer={renderer} />);

    expect(await screen.findByRole("textbox", { name: /mermaid source/i })).toHaveClass(
      "cm-editor",
    );
    expect(await screen.findByLabelText(/rendered test diagram/i)).toBeInTheDocument();
    expect(screen.getByText(/mermaid 11\.0\.0-test/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /mermaid documentation/i })).toHaveAttribute(
      "href",
      "https://mermaid.js.org/",
    );
  });

  it("inspects the Rendered Diagram inside an Infinite Viewer Canvas", async () => {
    const renderer: MermaidRenderer = {
      version: "11.0.0-test",
      render: vi.fn(async () => ({
        svg: '<svg role="img" aria-label="Rendered process diagram"><text>Flow</text></svg>',
      })),
    };

    render(<App mermaidRenderer={renderer} />);

    const renderedDiagram = await screen.findByLabelText(/rendered process diagram/i);
    const canvas = screen.getByRole("group", { name: /infinite viewer canvas/i });
    expect(within(canvas).getByLabelText(/rendered process diagram/i)).toBe(renderedDiagram);
    expect(screen.getByRole("toolbar", { name: /viewer navigation/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /fit diagram/i })).toBeInTheDocument();
  });

  it("preserves invalid Mermaid Source, shows a Local Error, and keeps the Last Valid Render", async () => {
    const renderer: MermaidRenderer = {
      version: "11.0.0-test",
      render: vi.fn(async (source) => {
        if (source.includes("not valid")) {
          throw new Error("Mermaid syntax error");
        }

        return {
          svg: '<svg role="img" aria-label="Last valid render"><text>Still visible</text></svg>',
        };
      }),
    };

    render(<App mermaidRenderer={renderer} />);
    expect(await screen.findByLabelText(/last valid render/i)).toBeInTheDocument();

    const editor = await screen.findByRole("textbox", { name: /mermaid source/i });
    fireEvent.input(editor, { target: { value: "not valid mermaid source" } });

    expect(await screen.findByRole("alert")).toHaveTextContent("Mermaid syntax error");
    expect(screen.getByLabelText(/last valid render/i)).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /mermaid source/i })).toHaveValue(
      "not valid mermaid source",
    );
  });

  it("loads the Sample Diagram from the Local Diagram Store and creates generated Diagrams", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(await screen.findByRole("button", { name: /sample process diagram/i })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /^new$/i }));
    await user.click(screen.getByRole("menuitem", { name: /flowchart/i }));

    expect(await screen.findByRole("button", { name: /untitled diagram 1/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/mermaid source/i)).toHaveValue(
      "flowchart LR\n  Start[Start]\n  Finish[Finish]\n  Start --> Finish",
    );
  });

  it("creates a Diagram from a chosen Starter Template and saves it to the Library", async () => {
    const user = userEvent.setup();
    render(<App />);
    await screen.findByRole("button", { name: /sample process diagram/i });

    await user.click(screen.getByRole("button", { name: /^new$/i }));
    const menu = screen.getByRole("menu", { name: /starter templates/i });
    await user.click(within(menu).getByRole("menuitem", { name: /sequence/i }));

    expect(
      await screen.findByRole("button", { name: /untitled diagram 1/i }),
    ).toBeInTheDocument();
    expect((screen.getByLabelText(/mermaid source/i) as HTMLTextAreaElement).value).toContain(
      "sequenceDiagram",
    );
    // Choosing a template dismisses the picker.
    expect(screen.queryByRole("menu", { name: /starter templates/i })).not.toBeInTheDocument();
  });

  it("writes the chosen Mermaid theme into the current Diagram's Source", async () => {
    await indexedDB.deleteDatabase("SlugmaidThemeTest");
    const user = userEvent.setup();
    const store = createLocalDiagramStore("SlugmaidThemeTest");
    render(<App diagramStore={store} />);
    await screen.findByRole("button", { name: /sample process diagram/i });

    await user.selectOptions(screen.getByLabelText(/mermaid theme/i), "dark");

    const editor = screen.getByLabelText(/mermaid source/i) as HTMLTextAreaElement;
    await waitFor(() => expect(editor.value).toContain("theme: dark"));
    expect(editor.value).toContain("flowchart");
    expect(screen.getByLabelText(/mermaid theme/i)).toHaveValue("dark");

    await waitFor(async () => {
      const diagrams = await store.openDiagramLibrary();
      expect(diagrams[0].mermaidSource).toContain("theme: dark");
    });
  });

  it("does not modify Mermaid Configuration from the App Theme", async () => {
    render(<App />);

    const editor = (await screen.findByLabelText(
      /mermaid source/i,
    )) as HTMLTextAreaElement;

    expect(editor.value).not.toContain("config:");
    expect(editor.value).not.toContain("theme:");
    expect(screen.getByLabelText(/mermaid theme/i)).toHaveValue("default");
  });

  it("locally auto-saves Mermaid Source edits", async () => {
    await indexedDB.deleteDatabase("SlugmaidAutoSaveTest");
    const store = createLocalDiagramStore("SlugmaidAutoSaveTest");
    const { unmount } = render(<App diagramStore={store} />);
    await screen.findByRole("button", { name: /sample process diagram/i });
    const editor = await screen.findByLabelText(/mermaid source/i);

    fireEvent.input(editor, { target: { value: "sequenceDiagram\n  Alice->>Bob: Hello" } });
    await waitFor(() =>
      expect(screen.getByLabelText(/mermaid source/i)).toHaveValue(
        "sequenceDiagram\n  Alice->>Bob: Hello",
      ),
    );
    await waitFor(async () => {
      const diagrams = await store.openDiagramLibrary();
      expect(diagrams[0].mermaidSource).toBe("sequenceDiagram\n  Alice->>Bob: Hello");
    });
    unmount();

    render(<App diagramStore={store} />);
    await screen.findByRole("button", { name: /sample process diagram/i });

    expect(await screen.findByLabelText(/mermaid source/i)).toHaveValue(
      "sequenceDiagram\n  Alice->>Bob: Hello",
    );
  });

  it("collapses the Diagram Library and Source Panel independently", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /collapse diagram library/i }));

    expect(screen.queryByRole("complementary", { name: /diagram library/i })).not.toBeInTheDocument();
    expect(screen.getByRole("complementary", { name: /source panel/i })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /collapse source panel/i }));

    expect(screen.queryByRole("complementary", { name: /source panel/i })).not.toBeInTheDocument();
    expect(screen.getByRole("region", { name: /rendered diagram/i })).toBeInTheDocument();
  });

  it("remembers Workspace Layout State locally outside Diagram state", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);

    await user.click(screen.getByRole("button", { name: /collapse diagram library/i }));
    await user.click(screen.getByRole("button", { name: /collapse source panel/i }));
    unmount();

    render(<App />);

    expect(screen.queryByRole("complementary", { name: /diagram library/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("complementary", { name: /source panel/i })).not.toBeInTheDocument();
    expect(localStorage.getItem("slugmaid.workspaceLayout")).toBe(
      JSON.stringify({ isLibraryCollapsed: true, isSourceCollapsed: true }),
    );
    expect(localStorage.getItem("slugmaid.diagram")).toBeNull();
  });
});
