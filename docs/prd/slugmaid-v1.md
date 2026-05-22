# Slugmaid v1 PRD

## Problem Statement

Users need a free way to create, store, view, annotate, and export Mermaid diagrams without paying for hosted diagram tools. Existing online tools often tie useful storage/export workflows to accounts, subscriptions, or central storage, while Slugmaid should keep Diagram data in the user's browser and preserve Mermaid Source portability.

## Solution

Slugmaid v1 is a local-first Mermaid diagram editor hosted as a static website. Users manage a browser-local Diagram Library, edit Mermaid Source in a collapsible Source Panel, view the Rendered Diagram on an Infinite Viewer Canvas, add optional canvas Annotations, and export diagrams as Mermaid Source, SVG, or PNG.

The app has no accounts, subscriptions, analytics, external error reporting, collaboration, hosted sharing, server-side Diagram storage, or AI features in v1.

## User Stories

1. As a user, I want to open Slugmaid directly into the Workspace, so that I can start working without a marketing page.
2. As a user, I want a Sample Diagram when my Diagram Library is empty, so that the app is immediately understandable.
3. As a user, I want to create a Diagram from a Starter Template, so that I can begin with valid Mermaid Source.
4. As a user, I want every Diagram to have a name, so that I can identify it in the Diagram Library.
5. As a user, I want Slugmaid to generate a name automatically, so that creating a Diagram is quick.
6. As a user, I want duplicate Diagram names to be allowed with a warning, so that I am informed without being blocked.
7. As a user, I want to edit Mermaid Source in a Source Panel, so that the Mermaid text remains the source of truth.
8. As a user, I want the Rendered Diagram to update from Mermaid Source, so that I can see changes as I work.
9. As a user, I want the Last Valid Render to remain visible when Mermaid Source is invalid, so that temporary syntax errors do not blank the viewer.
10. As a user, I want local Mermaid validation only, so that Slugmaid follows Mermaid rather than inventing separate rules.
11. As a user, I want any Mermaid Source supported by the installed Mermaid Version to work, so that Slugmaid stays compatible with Mermaid.
12. As a user, I want the Mermaid Version visible in a help/about area, so that I can compare behavior against official Mermaid documentation.
13. As a user, I want a Mermaid Documentation Link, so that I can use the official docs instead of separate Slugmaid syntax docs.
14. As a user, I want Theme Controls to modify Mermaid Source/frontmatter, so that styling remains portable.
15. As a user, I want the app UI to follow system light/dark theme, so that Slugmaid feels native to my environment.
16. As a user, I want App Theme to stay separate from Mermaid Configuration, so that exports are not changed silently by my system theme.
17. As a user, I want multiple Diagrams saved locally in a Diagram Library, so that I can maintain process documentation over time.
18. As a user, I want Local Auto-Save, so that my Mermaid Source and Diagram state are preserved as I work.
19. As a user, I want invalid Mermaid Source to be auto-saved too, so that unfinished edits are not lost.
20. As a user, I want Version History for each Diagram, so that I can restore recent previous states.
21. As a user, I want Version History limited to five previous states, so that storage remains bounded.
22. As a user, I want Version Restore to replace the current Diagram, so that restoring behaves directly.
23. As a user, I want Version Restore to preserve the current state first, so that I can undo an accidental restore.
24. As a user, I want Annotations restored with Version History, so that restored Diagrams match prior documentation state.
25. As a user, I want to duplicate a Diagram, so that I can branch work without relying only on Version History.
26. As a user, I want Diagram Duplicate to copy Mermaid Source, Categories, and Annotations but not Version History, so that the duplicate starts clean.
27. As a user, I want Managed Categories, so that I can organize my Diagram Library.
28. As a user, I want Categories to be optional, so that I can leave Diagrams uncategorised.
29. As a user, I want a Diagram to belong to multiple Categories, so that one Diagram can appear in several groupings.
30. As a user, I want Category names to be unique case-insensitively, so that browsing is not ambiguous.
31. As a user, I want to rename and delete Managed Categories, so that I can maintain my organization scheme.
32. As a user, I want deleting a Category not to delete Diagrams, so that organization changes are safe.
33. As a user, I want to browse the Diagram Library by Category, so that I can find Diagrams without search.
34. As a user, I want the Diagram Library sorted by most recently updated by default, so that active work is easy to find.
35. As a user, I want Diagrams to record created and updated timestamps, so that duplicate names remain understandable.
36. As a user, I want to move deleted Diagrams to Trash, so that accidental deletion is recoverable.
37. As a user, I want Trash to retain Diagrams for five days, so that recovery has a clear window.
38. As a user, I want to be warned when moving a Diagram to Trash, so that I understand the retention period.
39. As a user, I want expired Trash Diagrams removed on app load and when opening Trash, so that the retention rule is enforced.
40. As a user, I want to import Mermaid Source files, so that I can bring previous documents into Slugmaid.
41. As a user, I want imports to create new Diagrams by default, so that existing work is not overwritten.
42. As a user, I want Replacement Import to be explicit, so that overwriting current Mermaid Source is intentional.
43. As a user, I want imported Diagrams to receive only user-chosen Categories, so that Slugmaid does not infer organization incorrectly.
44. As a user, I want Drag-and-Drop Import for Mermaid Source files and Library Backup files, so that import is convenient.
45. As a user, I want SVG and PNG imports rejected, so that imports stay Mermaid-source based.
46. As a user, I want Clipboard Import to create a new Diagram from Mermaid Source, so that copied Mermaid can be added quickly.
47. As a user, I want normal paste in the editor to edit the current Mermaid Source, so that editor behavior is predictable.
48. As a user, I want to export Mermaid Source, so that I can use the Diagram in another Mermaid viewer.
49. As a user, I want to export SVG, so that I can use vector output in documents and tools.
50. As a user, I want to export PNG, so that I can use raster output in documents, slides, and printing workflows.
51. As a user, I want PNG Export to include Annotations, so that exported images match my annotated documentation.
52. As a user, I want Mermaid Export to exclude Annotations, so that the output remains pure Mermaid Source.
53. As a user, I want SVG Export to optionally include or exclude Annotations, so that I can choose clean or annotated vector output.
54. As a user, I want export annotation inclusion to be explicit, so that temporary viewer toggles do not accidentally change exports.
55. As a user, I want Exports to include the whole Diagram content, so that zoom/pan viewport state does not crop output.
56. As a user, I want PNG Background options, so that PNG exports can be transparent or solid.
57. As a user, I want SVG Export to be transparent by default with optional background, so that SVG output embeds cleanly.
58. As a user, I want PNG Scale presets, so that exported PNGs can be crisp without custom dimension controls.
59. As a user, I want Export filenames based on the Diagram name and format, so that files are predictable.
60. As a user, I want Clipboard Copy for Mermaid Source, SVG markup, or PNG image data, so that I can paste content elsewhere without share links.
61. As a user, I want a Library Backup JSON file, so that I can move or safeguard my browser-local Diagram Library.
62. As a user, I want Library Backup to include Diagrams, Categories, Annotations, Version History, and Trash, so that backup represents my local data.
63. As a user, I want Library Backup filenames to include the date, so that backups are easy to manage.
64. As a user, I want Backup Import to merge by default, so that restoring a backup does not accidentally erase current work.
65. As a user, I want Backup Import to replace the Diagram Library only when explicitly chosen, so that destructive restore is intentional.
66. As a user, I want a Local Storage Notice, so that I understand my data is stored only in this browser.
67. As a user, I want a Privacy Page, so that I can confirm there are no accounts or server-side Diagram storage.
68. As a user, I want Local Data Reset with explicit confirmation, so that I can clear browser-local data intentionally.
69. As a user, I want Local Data Reset to suggest Library Backup first, so that I do not lose data by mistake.
70. As a user, I want Local Errors to stay in the app, so that Diagram data is not sent to external error services.
71. As a user, I want the Source Panel to be collapsible, so that the Rendered Diagram can fill more of the Workspace.
72. As a user, I want the Diagram Library and Source Panel to collapse independently, so that I can control the Workspace layout.
73. As a user, I want Workspace Layout State remembered locally, so that panel preferences persist between visits.
74. As a user, I want Workspace Layout State excluded from Version History, Exports, and Library Backup, so that it remains UI preference only.
75. As a user, I want the Rendered Diagram in an Infinite Viewer Canvas, so that I can pan, zoom, fit, and inspect large diagrams.
76. As a user, I want Annotation Mode separate from normal viewer navigation, so that pan/zoom and annotation editing do not conflict.
77. As a user, I want Text Annotations, so that I can add notes over diagrams.
78. As a user, I want Arrow Annotations, so that I can point to areas of interest.
79. As a user, I want Highlight Annotations, so that I can frame or emphasize diagram areas.
80. As a user, I want Freehand Annotations, so that I can mark diagrams quickly.
81. As a user, I want Annotations to be canvas-positioned overlays, so that they do not pretend to attach to Mermaid nodes.
82. As a user, I want Annotations visible by default with a viewer toggle, so that I can inspect clean or annotated views.
83. As a user, I want completed Annotation edits to be Stable Editing Moments, so that Version History captures meaningful annotation changes.
84. As a user, I want Keyboard Shortcuts for common actions, so that the tool feels efficient without a custom shortcut system.
85. As a user, I want best-effort handling of Concurrent Local Edits, so that multiple tabs do not become a collaboration model.

## Implementation Decisions

- Build Slugmaid as a Vite, React, and TypeScript static web app for Vercel hosting.
- Use Mermaid as the rendering and validation authority for Mermaid Source.
- Store the Diagram Library in browser-local IndexedDB through Dexie.
- Use CodeMirror 6 for Mermaid Source editing.
- Use lucide-react for standard iconography.
- Use Source-First Editing: Mermaid Source is authoritative over the Rendered Diagram.
- Keep the Last Valid Render visible when current Mermaid Source is invalid.
- Provide a Desktop-First Layout that remains responsive.
- Use compact Tool Chrome rather than a landing page or marketing shell.
- Make the Workspace the first screen.
- Include a collapsible Diagram Library and collapsible Source Panel.
- Use an Infinite Viewer Canvas with pan, zoom, fit, and reset controls.
- Implement Annotations as overlay state on the Infinite Viewer Canvas, not Mermaid Source and not Mermaid node attachments.
- Use Annotation Mode for adding, selecting, moving, editing, and deleting Annotations.
- Support Text Annotation, Arrow Annotation, Highlight Annotation, and Freehand Annotation in v1.
- Treat completed Annotation edits as Stable Editing Moments.
- Keep Workspace Layout State local and outside Diagram state, Version History, Exports, and Library Backup.
- Store full Diagram state in Version History, including Annotations, but not generated Rendered Diagrams or transient viewer state.
- Keep the five most recent previous states in Version History.
- Preserve current Diagram state before Version Restore replaces it.
- Use Managed Categories with case-insensitive unique names.
- Allow Diagrams to be uncategorised or assigned to multiple Categories.
- Allow duplicate Diagram names, but warn on create/rename when duplicating.
- Sort Diagram Library by most recently updated by default.
- Move deleted Diagrams to Trash.
- Retain Trash Diagrams for five days and warn users when moving a Diagram to Trash.
- Permanently delete expired Trash Diagrams on app load and when opening Trash.
- Support Import from Mermaid Source files, Clipboard Import, and Drag-and-Drop Import.
- Reject SVG and PNG files as imports.
- Support Library Backup and Backup Import as separate flows from Diagram-level Exports.
- Backup Import merges by default and replaces only when explicitly chosen.
- Support Mermaid Export, SVG Export, PNG Export, and Clipboard Copy.
- Mermaid Export excludes Annotations.
- PNG Export includes Annotations by default and supports transparent or solid PNG Background plus preset PNG Scale.
- SVG Export is transparent by default and may include SVG Background and Annotations when explicitly chosen.
- Export whole Diagram content rather than the current viewer viewport.
- Use slugified Diagram names for Diagram-level Export filenames.
- Use dated filenames for Library Backup files.
- Provide a Local Storage Notice and Privacy Page.
- Provide Local Data Reset with explicit confirmation and a prompt to create a Library Backup first.
- Show Local Errors in the app without sending data to external services.
- Use conventional Keyboard Shortcuts only, without a custom shortcut system.
- Handle Concurrent Local Edits best-effort with last write wins and local warning when detected.

## Testing Decisions

- Use Test-Driven Development for implementation: one failing behavior test, minimal implementation, then repeat.
- Tests should verify observable behavior through public interfaces rather than implementation details.
- Use Vitest for local domain behavior such as Diagram Library operations, Version History, Trash cleanup, import/export decisions, filename generation, and backup merge/replace behavior.
- Use browser-level tests sparingly for critical flows such as edit Mermaid Source, render a Diagram, preserve Last Valid Render on invalid input, and perform an export action.
- Avoid brittle visual snapshot tests in v1.
- Prioritize tests around local data safety: auto-save, restore, Trash retention, Backup Import, and Local Data Reset confirmation behavior.

## Out of Scope

- Accounts, login, subscriptions, and server-side Diagram storage.
- Hosted public share links.
- Search across the Diagram Library.
- Command palette.
- PWA, installability, and offline-after-first-visit support.
- AI-assisted diagram generation or editing.
- Markdown export.
- Dedicated print support.
- Analytics.
- External error reporting such as Sentry or LogRocket.
- Direct local file-handle open/save through the File System Access API.
- General app settings page.
- Viewer minimap.
- Collaboration.
- Custom Mermaid validation or linting outside Mermaid itself.
- Importing SVG or PNG as editable diagrams.
- Visual Mermaid node editing or drag-and-drop diagram construction.
- Nested Categories.
- Rich whiteboard features beyond the v1 Annotation types.

## Further Notes

- Slugmaid wraps Mermaid rather than replacing Mermaid with a custom diagram language or visual model.
- Mermaid Source portability is a core product rule: Theme Controls modify Mermaid Source/frontmatter rather than hidden Slugmaid-only render settings.
- Browser-local storage is central to the product but fragile by nature; Library Backup and Local Storage Notice are part of the trust model.
- ADRs currently captured:
  - IndexedDB through Dexie for the Local Diagram Store.
  - Vite, React, and TypeScript static app for Vercel hosting.
