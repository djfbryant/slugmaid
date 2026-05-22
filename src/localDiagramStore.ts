import Dexie, { type EntityTable } from "dexie";
import { stripMermaidFrontmatter } from "./mermaidConfig";

export type Diagram = {
  id: string;
  name: string;
  mermaidSource: string;
  diagramType: string;
  createdAt: string;
  updatedAt: string;
  isSample: boolean;
};

export type DiagramWriteResult = {
  diagram: Diagram;
  warning: string | null;
};

export type LocalDiagramStore = ReturnType<typeof createLocalDiagramStore>;

type SlugmaidDatabase = Dexie & {
  diagrams: EntityTable<Diagram, "id">;
};

const sampleDiagramSource = `flowchart LR
  Idea[Capture Mermaid Source]
  Render[Rendered Diagram]
  Export[Export when ready]
  Idea --> Render --> Export`;

const starterTemplateSource = `flowchart LR
  Start[Start]
  Finish[Finish]
  Start --> Finish`;

function createDatabase(databaseName: string): SlugmaidDatabase {
  const database = new Dexie(databaseName) as SlugmaidDatabase;
  database.version(1).stores({
    diagrams: "id, name, updatedAt, createdAt, isSample",
  });
  return database;
}

function createSampleDiagram(now = new Date()): Diagram {
  const timestamp = now.toISOString();

  return {
    id: "sample-process-diagram",
    name: "Sample Process Diagram",
    mermaidSource: sampleDiagramSource,
    diagramType: "flowchart",
    createdAt: timestamp,
    updatedAt: timestamp,
    isSample: true,
  };
}

function inferDiagramType(mermaidSource: string) {
  return stripMermaidFrontmatter(mermaidSource).trim().split(/\s+/)[0] || "flowchart";
}

function createDiagramId() {
  return crypto.randomUUID();
}

async function nextGeneratedName(database: SlugmaidDatabase) {
  const diagrams = await database.diagrams.toArray();
  const names = new Set(diagrams.map((diagram) => diagram.name.toLowerCase()));
  let index = 1;

  while (names.has(`untitled diagram ${index}`)) {
    index += 1;
  }

  return `Untitled Diagram ${index}`;
}

async function duplicateNameWarning(database: SlugmaidDatabase, name: string, exceptId?: string) {
  const diagrams = await database.diagrams.toArray();
  const matchingDiagram = diagrams.find(
    (diagram) => diagram.id !== exceptId && diagram.name.toLowerCase() === name.toLowerCase(),
  );

  return matchingDiagram ? `A Diagram named "${name}" already exists.` : null;
}

export function createLocalDiagramStore(databaseName = "Slugmaid") {
  const database = createDatabase(databaseName);

  return {
    async openDiagramLibrary() {
      const diagramCount = await database.diagrams.count();

      if (diagramCount === 0) {
        await database.diagrams.put(createSampleDiagram());
      }

      return database.diagrams.orderBy("updatedAt").reverse().toArray();
    },

    async createDiagram(input?: { name?: string; mermaidSource?: string }): Promise<DiagramWriteResult> {
      const timestamp = new Date().toISOString();
      const mermaidSource = input?.mermaidSource ?? starterTemplateSource;
      const name = input?.name?.trim() || (await nextGeneratedName(database));
      const diagram: Diagram = {
        id: createDiagramId(),
        name,
        mermaidSource,
        diagramType: inferDiagramType(mermaidSource),
        createdAt: timestamp,
        updatedAt: timestamp,
        isSample: false,
      };
      const warning = await duplicateNameWarning(database, name);

      await database.diagrams.add(diagram);

      return { diagram, warning };
    },

    async getDiagram(id: string) {
      return database.diagrams.get(id);
    },

    async autoSaveDiagram(
      id: string,
      input: { name?: string; mermaidSource?: string; expectedUpdatedAt?: string },
    ): Promise<DiagramWriteResult> {
      const existing = await database.diagrams.get(id);

      if (!existing) {
        throw new Error(`Diagram "${id}" was not found.`);
      }

      const name = input.name?.trim() || existing.name;
      const mermaidSource = input.mermaidSource ?? existing.mermaidSource;
      const diagram: Diagram = {
        ...existing,
        name,
        mermaidSource,
        diagramType: inferDiagramType(mermaidSource),
        updatedAt: new Date().toISOString(),
      };
      const duplicateWarning =
        input.name && input.name.trim() !== existing.name
          ? await duplicateNameWarning(database, name, id)
          : null;
      const concurrentEditWarning =
        input.expectedUpdatedAt && input.expectedUpdatedAt !== existing.updatedAt
          ? "This Diagram changed in another tab. Your latest local edit was saved."
          : null;

      await database.diagrams.put(diagram);

      return { diagram, warning: duplicateWarning ?? concurrentEditWarning };
    },
  };
}
