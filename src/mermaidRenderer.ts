import mermaid from "mermaid";
import mermaidPackage from "mermaid/package.json";

export type MermaidRenderResult = {
  svg: string;
};

export type MermaidRenderer = {
  version: string;
  render: (mermaidSource: string) => Promise<MermaidRenderResult>;
};

mermaid.initialize({
  startOnLoad: false,
  securityLevel: "strict",
});

let renderIndex = 0;

export const defaultMermaidRenderer: MermaidRenderer = {
  version: mermaidPackage.version,
  async render(mermaidSource) {
    renderIndex += 1;
    const { svg } = await mermaid.render(`slugmaid-render-${renderIndex}`, mermaidSource);

    return { svg };
  },
};
