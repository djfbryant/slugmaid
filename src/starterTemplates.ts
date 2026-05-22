// Starter Templates seed a new Diagram with editable Mermaid Source. They are
// plain Mermaid text — no Slugmaid-only metadata — so the Diagram stays
// portable from the moment it is created.

export type StarterTemplate = {
  id: string;
  name: string;
  description: string;
  diagramType: string;
  mermaidSource: string;
};

export const starterTemplates: StarterTemplate[] = [
  {
    id: "flowchart",
    name: "Flowchart",
    description: "Boxes and arrows for a process or decision flow.",
    diagramType: "flowchart",
    mermaidSource: "flowchart LR\n  Start[Start]\n  Finish[Finish]\n  Start --> Finish",
  },
  {
    id: "sequence",
    name: "Sequence",
    description: "Messages exchanged between participants over time.",
    diagramType: "sequenceDiagram",
    mermaidSource:
      "sequenceDiagram\n  participant Alice\n  participant Bob\n  Alice->>Bob: Request\n  Bob-->>Alice: Response",
  },
  {
    id: "class",
    name: "Class",
    description: "Types, fields, and relationships in a data model.",
    diagramType: "classDiagram",
    mermaidSource:
      "classDiagram\n  class Diagram {\n    +String name\n    +render()\n  }\n  Diagram --> MermaidSource",
  },
  {
    id: "state",
    name: "State",
    description: "States and transitions of a workflow or machine.",
    diagramType: "stateDiagram-v2",
    mermaidSource:
      "stateDiagram-v2\n  [*] --> Draft\n  Draft --> Published\n  Published --> [*]",
  },
];
