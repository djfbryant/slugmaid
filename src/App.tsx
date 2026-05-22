import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  BookOpen,
  FileText,
  FolderOpen,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
} from "lucide-react";
import "./styles.css";
import {
  createLocalDiagramStore,
  type Diagram,
  type LocalDiagramStore,
} from "./localDiagramStore";
import MermaidSourceEditor from "./MermaidSourceEditor";
import InfiniteViewerCanvas from "./InfiniteViewerCanvas";
import { defaultMermaidRenderer, type MermaidRenderer } from "./mermaidRenderer";
import { readWorkspaceLayoutState, writeWorkspaceLayoutState } from "./workspaceLayoutState";
import { starterTemplates, type StarterTemplate } from "./starterTemplates";
import { applyMermaidConfigTheme, readMermaidConfigTheme } from "./mermaidConfig";

const MERMAID_THEMES = ["default", "neutral", "dark", "forest"] as const;

type AppProps = {
  diagramStore?: LocalDiagramStore;
  mermaidRenderer?: MermaidRenderer;
};

type PanelKey = "library" | "source";

const TAB_WIDTH = 44;
const LIBRARY_WIDTH = 272;
const SOURCE_WIDTH = 352;
const EXPAND_THRESHOLD = 128;

function App({ diagramStore, mermaidRenderer = defaultMermaidRenderer }: AppProps) {
  const [store] = useState(() => diagramStore ?? createLocalDiagramStore());
  const [layoutState, setLayoutState] = useState(readWorkspaceLayoutState);
  const [diagrams, setDiagrams] = useState<Diagram[]>([]);
  const [currentDiagramId, setCurrentDiagramId] = useState<string | null>(null);
  const [sourceDraft, setSourceDraft] = useState("");
  const [localWarning, setLocalWarning] = useState<string | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const [lastValidRender, setLastValidRender] = useState<string | null>(null);
  const [drag, setDrag] = useState<{ panel: PanelKey; px: number } | null>(null);
  const [templateMenuAnchor, setTemplateMenuAnchor] = useState<{
    top: number;
    left: number;
  } | null>(null);
  const isTemplateMenuOpen = templateMenuAnchor !== null;
  const saveQueue = useRef(Promise.resolve());
  const workspaceRef = useRef<HTMLElement | null>(null);
  const dragMovedRef = useRef(false);
  const { isLibraryCollapsed, isSourceCollapsed } = layoutState;
  const currentDiagram = diagrams.find((diagram) => diagram.id === currentDiagramId) ?? null;

  useEffect(() => {
    writeWorkspaceLayoutState(layoutState);
  }, [layoutState]);

  useEffect(() => {
    if (!isTemplateMenuOpen) {
      return;
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setTemplateMenuAnchor(null);
      }
    };
    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (!(event.target as HTMLElement).closest(".new-diagram")) {
        setTemplateMenuAnchor(null);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
    };
  }, [isTemplateMenuOpen]);

  useEffect(() => {
    let isMounted = true;

    store.openDiagramLibrary().then((loadedDiagrams) => {
      if (!isMounted) {
        return;
      }

      setDiagrams(loadedDiagrams);
      setCurrentDiagramId(loadedDiagrams[0]?.id ?? null);
      setSourceDraft(loadedDiagrams[0]?.mermaidSource ?? "");
    });

    return () => {
      isMounted = false;
    };
  }, [store]);

  useEffect(() => {
    if (!sourceDraft.trim()) {
      return;
    }

    let isCurrent = true;

    mermaidRenderer
      .render(sourceDraft)
      .then((result) => {
        if (!isCurrent) {
          return;
        }

        setLastValidRender(result.svg);
        setLocalError(null);
      })
      .catch((error: unknown) => {
        if (!isCurrent) {
          return;
        }

        setLocalError(
          error instanceof Error
            ? error.message
            : "Mermaid could not render the current Mermaid Source.",
        );
      });

    return () => {
      isCurrent = false;
    };
  }, [mermaidRenderer, sourceDraft]);

  const setLibraryCollapsed = (isCollapsed: boolean) => {
    setLayoutState((current) => ({ ...current, isLibraryCollapsed: isCollapsed }));
  };

  const setSourceCollapsed = (isCollapsed: boolean) => {
    setLayoutState((current) => ({ ...current, isSourceCollapsed: isCollapsed }));
  };

  const expandPanel = (panel: PanelKey) => {
    if (panel === "library") {
      setLibraryCollapsed(false);
    } else {
      setSourceCollapsed(false);
    }
  };

  const handleTabPointerDown =
    (panel: PanelKey) => (event: ReactPointerEvent<HTMLButtonElement>) => {
      dragMovedRef.current = false;

      // Drag-to-resize only applies to the side-by-side desktop layout;
      // on the stacked mobile layout the tab is a plain tap target.
      if (window.innerWidth <= 880) {
        return;
      }

      event.currentTarget.setPointerCapture(event.pointerId);
      setDrag({ panel, px: TAB_WIDTH });
    };

  const handleTabPointerMove =
    (panel: PanelKey) => (event: ReactPointerEvent<HTMLButtonElement>) => {
      if (!drag || drag.panel !== panel || !workspaceRef.current) {
        return;
      }

      const rect = workspaceRef.current.getBoundingClientRect();
      const distance =
        panel === "library" ? event.clientX - rect.left : rect.right - event.clientX;
      const maxWidth = panel === "library" ? LIBRARY_WIDTH : SOURCE_WIDTH;
      const px = Math.min(maxWidth, Math.max(TAB_WIDTH, distance));

      if (px - TAB_WIDTH > 6) {
        dragMovedRef.current = true;
      }

      setDrag({ panel, px });
    };

  const handleTabPointerUp =
    (panel: PanelKey) => (event: ReactPointerEvent<HTMLButtonElement>) => {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }

      const reachedThreshold = (drag?.panel === panel ? drag.px : TAB_WIDTH) >= EXPAND_THRESHOLD;
      setDrag(null);

      if (!dragMovedRef.current || reachedThreshold) {
        expandPanel(panel);
      }
    };

  const columnWidth = (panel: PanelKey) => {
    if (drag?.panel === panel) {
      return `${drag.px}px`;
    }

    const isCollapsed = panel === "library" ? isLibraryCollapsed : isSourceCollapsed;
    if (isCollapsed) {
      return "2.75rem";
    }

    return panel === "library" ? "17rem" : "22rem";
  };

  const refreshLibrary = async (selectedDiagramId: string) => {
    const loadedDiagrams = await store.openDiagramLibrary();
    setDiagrams(loadedDiagrams);
    setCurrentDiagramId(selectedDiagramId);
  };

  const toggleTemplateMenu = (event: ReactMouseEvent<HTMLButtonElement>) => {
    if (isTemplateMenuOpen) {
      setTemplateMenuAnchor(null);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    setTemplateMenuAnchor({ top: rect.bottom + 8, left: rect.left });
  };

  const createDiagramFromTemplate = async (template: StarterTemplate) => {
    setTemplateMenuAnchor(null);
    const result = await store.createDiagram({ mermaidSource: template.mermaidSource });
    setLocalWarning(result.warning);
    setSourceDraft(result.diagram.mermaidSource);
    await refreshLibrary(result.diagram.id);
  };

  const configuredTheme = readMermaidConfigTheme(sourceDraft) ?? "default";
  const themeValue = (MERMAID_THEMES as readonly string[]).includes(configuredTheme)
    ? configuredTheme
    : "default";

  const changeMermaidTheme = (theme: string) => {
    void autoSaveSource(applyMermaidConfigTheme(sourceDraft, theme));
  };

  const selectDiagram = (diagram: Diagram) => {
    setCurrentDiagramId(diagram.id);
    setSourceDraft(diagram.mermaidSource);
    setLocalWarning(null);
  };

  const autoSaveSource = async (mermaidSource: string) => {
    setSourceDraft(mermaidSource);

    if (!currentDiagram) {
      return;
    }

    saveQueue.current = saveQueue.current.then(async () => {
      try {
        const latestDiagram =
          (await store.getDiagram(currentDiagram.id)) ?? currentDiagram;
        const result = await store.autoSaveDiagram(currentDiagram.id, {
          mermaidSource,
          expectedUpdatedAt: latestDiagram.updatedAt,
        });

        setLocalWarning(result.warning);
        setDiagrams((currentDiagrams) =>
          currentDiagrams
            .map((diagram) => (diagram.id === result.diagram.id ? result.diagram : diagram))
            .sort((left, right) => right.updatedAt.localeCompare(left.updatedAt)),
        );
        setCurrentDiagramId(result.diagram.id);
      } catch {
        // The Diagram may no longer exist locally (e.g. removed in another
        // tab). Last-write-wins means a dropped autosave is safe to ignore,
        // and swallowing it here keeps the save queue alive for later edits.
      }
    });

    await saveQueue.current;
  };

  return (
    <main
      ref={workspaceRef}
      className={[
        "workspace",
        isLibraryCollapsed ? "workspace--library-collapsed" : "",
        isSourceCollapsed ? "workspace--source-collapsed" : "",
        drag ? "workspace--dragging" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={
        drag
          ? { gridTemplateColumns: `${columnWidth("library")} 1fr ${columnWidth("source")}` }
          : undefined
      }
      role="application"
      aria-label="Slugmaid Workspace"
    >
      <header className="tool-chrome" role="banner" aria-label="Tool Chrome">
        <div className="brand-mark" aria-hidden="true">
          S
        </div>
        <div className="diagram-title">
          <span>Slugmaid</span>
          <strong>{currentDiagram?.name ?? "Loading Diagram Library"}</strong>
        </div>
        <nav className="tool-actions" aria-label="Workspace actions">
          <div className="new-diagram">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={isTemplateMenuOpen}
              onClick={toggleTemplateMenu}
            >
              <FileText size={16} aria-hidden="true" />
              New
            </button>
            {templateMenuAnchor ? (
              <div
                className="template-menu"
                role="menu"
                aria-label="Starter Templates"
                style={{ top: templateMenuAnchor.top, left: templateMenuAnchor.left }}
              >
                <p className="template-menu-title">Start from a template</p>
                {starterTemplates.map((template) => (
                  <button
                    key={template.id}
                    type="button"
                    role="menuitem"
                    className="template-option"
                    onClick={() => void createDiagramFromTemplate(template)}
                  >
                    <span className="template-option-name">{template.name}</span>
                    <span className="template-option-desc">{template.description}</span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <button type="button">
            <FolderOpen size={16} aria-hidden="true" />
            Import
          </button>
          <button type="button">
            <BookOpen size={16} aria-hidden="true" />
            Docs
          </button>
          <a className="tool-link" href="https://mermaid.js.org/" target="_blank" rel="noreferrer">
            Mermaid Documentation
          </a>
          <span className="mermaid-version">Mermaid {mermaidRenderer.version}</span>
        </nav>
      </header>

      {isLibraryCollapsed ? (
        <button
          type="button"
          className="panel-tab panel-tab--library"
          aria-label="Expand Diagram Library"
          onPointerDown={handleTabPointerDown("library")}
          onPointerMove={handleTabPointerMove("library")}
          onPointerUp={handleTabPointerUp("library")}
          onPointerCancel={() => setDrag(null)}
          onClick={(event) => {
            if (event.detail === 0) {
              expandPanel("library");
            }
          }}
        >
          <PanelLeftOpen size={16} aria-hidden="true" />
          <span className="panel-tab-label">Diagram Library</span>
        </button>
      ) : (
        <aside className="diagram-library" aria-label="Diagram Library">
          <div className="panel-heading">
            <h2>Diagram Library</h2>
            <button
              type="button"
              aria-label="Collapse Diagram Library"
              onClick={() => setLibraryCollapsed(true)}
            >
              <PanelLeftClose size={16} aria-hidden="true" />
            </button>
          </div>
          <ol className="diagram-list" aria-label="Saved Diagrams">
            {diagrams.map((diagram) => (
              <li key={diagram.id} aria-current={diagram.id === currentDiagramId ? "true" : undefined}>
                <button type="button" onClick={() => selectDiagram(diagram)}>
                  <span>{diagram.name}</span>
                  <small>
                    {diagram.diagramType}
                    {diagram.isSample ? " sample" : ""}
                  </small>
                </button>
              </li>
            ))}
          </ol>
        </aside>
      )}

      <section className="viewer" aria-label="Rendered Diagram">
        <InfiniteViewerCanvas>
          {lastValidRender ? (
            <div
              className="rendered-diagram"
              aria-label="Rendered Mermaid Diagram"
              dangerouslySetInnerHTML={{ __html: lastValidRender }}
            />
          ) : (
            <div className="rendered-card">
              <span>{currentDiagram?.diagramType ?? "Diagram"}</span>
              <i aria-hidden="true" />
              <span>{currentDiagram?.name ?? "Loading"}</span>
              <i aria-hidden="true" />
              <span>{currentDiagram?.isSample ? "Removable Sample" : "Local Diagram"}</span>
            </div>
          )}
        </InfiniteViewerCanvas>
        {localError ? (
          <p className="local-error" role="alert">
            {localError}
          </p>
        ) : null}
      </section>

      {isSourceCollapsed ? (
        <button
          type="button"
          className="panel-tab panel-tab--source"
          aria-label="Expand Source Panel"
          onPointerDown={handleTabPointerDown("source")}
          onPointerMove={handleTabPointerMove("source")}
          onPointerUp={handleTabPointerUp("source")}
          onPointerCancel={() => setDrag(null)}
          onClick={(event) => {
            if (event.detail === 0) {
              expandPanel("source");
            }
          }}
        >
          <PanelRightOpen size={16} aria-hidden="true" />
          <span className="panel-tab-label">Mermaid Source</span>
        </button>
      ) : (
        <aside className="source-panel" aria-label="Source Panel">
          <div className="panel-heading">
            <h2>Mermaid Source</h2>
            <button
              type="button"
              aria-label="Collapse Source Panel"
              onClick={() => setSourceCollapsed(true)}
            >
              <PanelRightClose size={16} aria-hidden="true" />
            </button>
          </div>
          <div className="source-toolbar">
            <label className="theme-control" htmlFor="mermaid-theme">
              <span>Mermaid theme</span>
              <select
                id="mermaid-theme"
                value={themeValue}
                onChange={(event) => changeMermaidTheme(event.target.value)}
              >
                <option value="default">Default</option>
                <option value="neutral">Neutral</option>
                <option value="dark">Dark</option>
                <option value="forest">Forest</option>
              </select>
            </label>
          </div>
          {localWarning ? (
            <p className="local-warning" role="status">
              {localWarning}
            </p>
          ) : null}
          <MermaidSourceEditor value={sourceDraft} onChange={(value) => void autoSaveSource(value)} />
        </aside>
      )}
    </main>
  );
}

export default App;
