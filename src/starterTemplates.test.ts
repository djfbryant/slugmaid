import { describe, expect, it } from "vitest";
import { starterTemplates } from "./starterTemplates";

describe("Starter Templates", () => {
  it("offers distinct templates that produce editable, multi-line Mermaid Source", () => {
    expect(starterTemplates.length).toBeGreaterThan(1);

    for (const template of starterTemplates) {
      expect(template.name.trim()).not.toBe("");
      expect(template.mermaidSource.trim()).not.toBe("");
      expect(template.mermaidSource).toContain("\n");
    }

    const types = starterTemplates.map((template) => template.diagramType);
    expect(new Set(types).size).toBe(types.length);
  });
});
