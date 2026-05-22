export type WorkspaceLayoutState = {
  isLibraryCollapsed: boolean;
  isSourceCollapsed: boolean;
};

export const workspaceLayoutStateKey = "slugmaid.workspaceLayout";

const defaultWorkspaceLayoutState: WorkspaceLayoutState = {
  isLibraryCollapsed: false,
  isSourceCollapsed: false,
};

export function readWorkspaceLayoutState(): WorkspaceLayoutState {
  const stored = localStorage.getItem(workspaceLayoutStateKey);

  if (!stored) {
    return defaultWorkspaceLayoutState;
  }

  try {
    const parsed = JSON.parse(stored) as Partial<WorkspaceLayoutState>;

    return {
      isLibraryCollapsed: parsed.isLibraryCollapsed === true,
      isSourceCollapsed: parsed.isSourceCollapsed === true,
    };
  } catch {
    return defaultWorkspaceLayoutState;
  }
}

export function writeWorkspaceLayoutState(layoutState: WorkspaceLayoutState) {
  localStorage.setItem(workspaceLayoutStateKey, JSON.stringify(layoutState));
}
