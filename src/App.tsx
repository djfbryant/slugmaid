import { useEffect, useState } from "react";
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
import { readWorkspaceLayoutState, writeWorkspaceLayoutState } from "./workspaceLayoutState";

const sampleSource = `flowchart LR
  Idea[Capture Mermaid Source]
  Render[Rendered Diagram]
  Export[Export when ready]
  Idea --> Render --> Export`;

function App() {
  const [layoutState, setLayoutState] = useState(readWorkspaceLayoutState);
  const { isLibraryCollapsed, isSourceCollapsed } = layoutState;

  useEffect(() => {
    writeWorkspaceLayoutState(layoutState);
  }, [layoutState]);

  const setLibraryCollapsed = (isCollapsed: boolean) => {
    setLayoutState((current) => ({ ...current, isLibraryCollapsed: isCollapsed }));
  };

  const setSourceCollapsed = (isCollapsed: boolean) => {
    setLayoutState((current) => ({ ...current, isSourceCollapsed: isCollapsed }));
  };

  return (
    <main
      className={[
        "workspace",
        isLibraryCollapsed ? "workspace--library-collapsed" : "",
        isSourceCollapsed ? "workspace--source-collapsed" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      role="application"
      aria-label="Slugmaid Workspace"
    >
      <header className="tool-chrome" role="banner" aria-label="Tool Chrome">
        <div className="brand-mark" aria-hidden="true">
          S
        </div>
        <div className="diagram-title">
          <span>Slugmaid</span>
          <strong>Sample Process Diagram</strong>
        </div>
        <nav className="tool-actions" aria-label="Workspace actions">
          {isLibraryCollapsed ? (
            <button type="button" onClick={() => setLibraryCollapsed(false)}>
              <PanelLeftOpen size={16} aria-hidden="true" />
              Library
            </button>
          ) : null}
          {isSourceCollapsed ? (
            <button type="button" onClick={() => setSourceCollapsed(false)}>
              <PanelRightOpen size={16} aria-hidden="true" />
              Source
            </button>
          ) : null}
          <button type="button">
            <FileText size={16} aria-hidden="true" />
            New
          </button>
          <button type="button">
            <FolderOpen size={16} aria-hidden="true" />
            Import
          </button>
          <button type="button">
            <BookOpen size={16} aria-hidden="true" />
            Docs
          </button>
        </nav>
      </header>

      {isLibraryCollapsed ? null : (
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
            <li aria-current="true">
              <span>Sample Process Diagram</span>
              <small>flowchart</small>
            </li>
          </ol>
        </aside>
      )}

      <section className="viewer" aria-label="Rendered Diagram">
        <div className="viewer-surface">
          <div className="rendered-card">
            <span>Capture Mermaid Source</span>
            <i aria-hidden="true" />
            <span>Rendered Diagram</span>
            <i aria-hidden="true" />
            <span>Export when ready</span>
          </div>
        </div>
      </section>

      {isSourceCollapsed ? null : (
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
          <textarea aria-label="Mermaid Source" defaultValue={sampleSource} spellCheck={false} />
        </aside>
      )}
    </main>
  );
}

export default App;
