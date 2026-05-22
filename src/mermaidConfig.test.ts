import { describe, expect, it } from "vitest";
import {
  applyMermaidConfigTheme,
  readMermaidConfigTheme,
  stripMermaidFrontmatter,
} from "./mermaidConfig";

describe("Mermaid Configuration frontmatter", () => {
  it("prepends a config frontmatter block when the source has none", () => {
    const source = "flowchart LR\n  A --> B";

    const themed = applyMermaidConfigTheme(source, "dark");

    expect(themed).toBe("---\nconfig:\n  theme: dark\n---\nflowchart LR\n  A --> B");
  });

  it("adds a config block to existing frontmatter that has none", () => {
    const source = "---\ntitle: My Diagram\n---\nflowchart LR\n  A --> B";

    const themed = applyMermaidConfigTheme(source, "forest");

    expect(themed).toBe(
      "---\ntitle: My Diagram\nconfig:\n  theme: forest\n---\nflowchart LR\n  A --> B",
    );
  });

  it("adds a theme to an existing config block", () => {
    const source = "---\nconfig:\n  look: handDrawn\n---\nflowchart LR\n  A --> B";

    const themed = applyMermaidConfigTheme(source, "dark");

    expect(themed).toBe(
      "---\nconfig:\n  theme: dark\n  look: handDrawn\n---\nflowchart LR\n  A --> B",
    );
  });

  it("replaces an existing theme without disturbing other config", () => {
    const source =
      "---\nconfig:\n  theme: neutral\n  look: handDrawn\n---\nflowchart LR\n  A --> B";

    const themed = applyMermaidConfigTheme(source, "dark");

    expect(themed).toBe(
      "---\nconfig:\n  theme: dark\n  look: handDrawn\n---\nflowchart LR\n  A --> B",
    );
  });

  it("reads the configured theme, or null when none is set", () => {
    expect(readMermaidConfigTheme("flowchart LR\n  A --> B")).toBeNull();
    expect(readMermaidConfigTheme("---\ntitle: X\n---\nflowchart LR")).toBeNull();
    expect(
      readMermaidConfigTheme("---\nconfig:\n  theme: forest\n---\nflowchart LR"),
    ).toBe("forest");
  });

  it("keeps the Diagram body portable when a theme is applied", () => {
    const body = "sequenceDiagram\n  Alice->>Bob: Hi";

    const themed = applyMermaidConfigTheme(body, "dark");

    expect(stripMermaidFrontmatter(themed)).toBe(body);
    expect(readMermaidConfigTheme(themed)).toBe("dark");
    // Re-theming an already-themed source does not stack frontmatter blocks.
    expect(stripMermaidFrontmatter(applyMermaidConfigTheme(themed, "neutral"))).toBe(body);
  });
});
