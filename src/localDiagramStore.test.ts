import { beforeEach, describe, expect, it } from "vitest";
import { createLocalDiagramStore } from "./localDiagramStore";

describe("Local Diagram Store", () => {
  beforeEach(async () => {
    await indexedDB.deleteDatabase("SlugmaidTest");
  });

  it("creates one removable Sample Diagram when the Diagram Library is empty", async () => {
    const store = createLocalDiagramStore("SlugmaidTest");

    const diagrams = await store.openDiagramLibrary();

    expect(diagrams).toHaveLength(1);
    expect(diagrams[0]).toMatchObject({
      name: "Sample Process Diagram",
      diagramType: "flowchart",
      isSample: true,
    });

    const reopened = await store.openDiagramLibrary();

    expect(reopened).toHaveLength(1);
  });

  it("creates, retrieves, updates, auto-saves, warns on duplicates, and sorts by most recently updated", async () => {
    const store = createLocalDiagramStore("SlugmaidTest");
    await store.openDiagramLibrary();

    const first = await store.createDiagram({ mermaidSource: "flowchart LR\n  A-->B" });
    const duplicate = await store.createDiagram({
      name: first.diagram.name,
      mermaidSource: "sequenceDiagram\n  Alice->>Bob: Hello",
    });

    expect(first.diagram.name).toBe("Untitled Diagram 1");
    expect(first.warning).toBeNull();
    expect(duplicate.warning).toBe(`A Diagram named "${first.diagram.name}" already exists.`);
    expect(first.diagram.createdAt).toBe(first.diagram.updatedAt);

    const saved = await store.autoSaveDiagram(first.diagram.id, {
      mermaidSource: "flowchart LR\n  A-->B\n  B-->C",
    });

    expect(saved.diagram.updatedAt > first.diagram.updatedAt).toBe(true);
    expect(saved.warning).toBeNull();
    await expect(store.getDiagram(first.diagram.id)).resolves.toMatchObject({
      mermaidSource: "flowchart LR\n  A-->B\n  B-->C",
      diagramType: "flowchart",
    });

    const diagrams = await store.openDiagramLibrary();

    expect(diagrams[0].id).toBe(first.diagram.id);
    expect(diagrams.map((diagram) => diagram.name)).toContain("Sample Process Diagram");
  });

  it("infers the Diagram Type from the body, ignoring config frontmatter", async () => {
    const store = createLocalDiagramStore("SlugmaidTest");

    const created = await store.createDiagram({
      mermaidSource: "---\nconfig:\n  theme: dark\n---\nsequenceDiagram\n  Alice->>Bob: Hi",
    });

    expect(created.diagram.diagramType).toBe("sequenceDiagram");
  });

  it("handles Concurrent Local Edits with last write wins and a local warning", async () => {
    const store = createLocalDiagramStore("SlugmaidTest");
    const created = await store.createDiagram({ mermaidSource: "flowchart LR\n  A-->B" });

    const otherTabSave = await store.autoSaveDiagram(created.diagram.id, {
      mermaidSource: "flowchart LR\n  A-->C",
      expectedUpdatedAt: created.diagram.updatedAt,
    });
    const staleSave = await store.autoSaveDiagram(created.diagram.id, {
      mermaidSource: "flowchart LR\n  A-->D",
      expectedUpdatedAt: created.diagram.updatedAt,
    });

    await expect(store.getDiagram(created.diagram.id)).resolves.toMatchObject({
      mermaidSource: "flowchart LR\n  A-->D",
    });
    expect(otherTabSave.warning).toBeNull();
    expect(staleSave.warning).toBe(
      "This Diagram changed in another tab. Your latest local edit was saved.",
    );
  });
});
