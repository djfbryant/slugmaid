# Slugmaid

Slugmaid is a free, local-first Mermaid diagram editor hosted as a website. It exists so users can create, preview, and export Mermaid diagrams without accounts, subscriptions, or server-side storage.

## Language

**Diagram**:
One named Mermaid text definition plus its rendered visual output and local organisation metadata.
_Avoid_: File, project, canvas

**Mermaid Source**:
The editable Mermaid text content that defines a Diagram.
_Avoid_: Code, script, markup

**Rendered Diagram**:
The visual SVG output produced from Mermaid Source.
_Avoid_: Preview, image, render

**Source-First Editing**:
An editing mode where Mermaid Source is the authority and the Rendered Diagram updates from it.
_Avoid_: Visual editing, canvas editing, drag-and-drop editing

**Last Valid Render**:
The most recent Rendered Diagram produced from valid Mermaid Source.
_Avoid_: Cached preview, fallback image, stale preview

**Diagram Type**:
The Mermaid diagram kind represented by a Diagram, such as flowchart or sequence diagram.
_Avoid_: Category, template, format

**Export**:
A user-produced copy of a Diagram as Mermaid Source, SVG, or raster image.
_Avoid_: Download, publish, share

**Mermaid Export**:
An Export that preserves the Diagram's Mermaid Source as a text file.
_Avoid_: Source download, code export

**SVG Export**:
An Export that preserves the Diagram's Rendered Diagram as an SVG file.
_Avoid_: Vector download, source export

**SVG Background**:
The optional solid background included when creating an SVG Export.
_Avoid_: Viewer background, page color

**PNG Export**:
An Export that preserves the Diagram's Rendered Diagram as a PNG image.
_Avoid_: Screenshot, raster download

**PNG Background**:
The transparent or solid background used when creating a PNG Export.
_Avoid_: Viewer background, page color

**PNG Scale**:
The preset resolution multiplier used when creating a PNG Export.
_Avoid_: Custom dimensions, viewport zoom

**Import**:
A user action that creates or updates a Diagram from Mermaid Source brought into Slugmaid.
_Avoid_: Upload, sync, restore

**Library Backup**:
A user-produced file containing the Diagram Library for transfer or safekeeping.
_Avoid_: Cloud backup, sync, export

**Backup Import**:
A user action that restores Diagram Library content from a Library Backup.
_Avoid_: Mermaid import, sync, migration

**Drag-and-Drop Import**:
An Import or Backup Import started by dropping a supported file into Slugmaid.
_Avoid_: Upload, sync, SVG import

**Clipboard Copy**:
A user action that copies Diagram content to the system clipboard without creating a shared link.
_Avoid_: Share link, publish, sync

**Clipboard Import**:
An Import that creates a Diagram from Mermaid Source read from the system clipboard.
_Avoid_: Paste, replacement import, share link

**Diagram Duplicate**:
A new Diagram created from an existing Diagram.
_Avoid_: Version, restore, fork

**Keyboard Shortcut**:
A conventional key command for common editing, import, export, backup, or viewer actions.
_Avoid_: Command palette, macro, custom keybinding

**Replacement Import**:
An Import that overwrites the Mermaid Source of the current Diagram.
_Avoid_: Merge, update, sync

**Local Auto-Save**:
Automatic browser-local preservation of Diagram changes as the user edits.
_Avoid_: Manual save, cloud sync, backup

**Version History**:
A browser-local sequence of previous Diagram states that a user can inspect or restore.
_Avoid_: Backup, audit log, cloud history

**Mermaid Configuration**:
The official Mermaid styling and rendering options used by a Diagram.
_Avoid_: Slugmaid styling, custom theme system, design settings

**Theme Control**:
A Slugmaid UI control that changes Mermaid Configuration in Mermaid Source.
_Avoid_: Hidden theme setting, app-only styling

**Mermaid Documentation Link**:
A navigation point from Slugmaid to Mermaid's official documentation.
_Avoid_: Built-in docs, copied syntax guide, Slugmaid docs

**Mermaid Version**:
The installed Mermaid library version used to render and validate Mermaid Source.
_Avoid_: App version, syntax version

**Starter Template**:
Initial Mermaid Source used when creating a new Diagram.
_Avoid_: Built-in diagram, example project, wizard

**Sample Diagram**:
A removable Diagram created locally for first-time users when the Diagram Library is empty.
_Avoid_: Tutorial, demo project, documentation

**Workspace**:
The main Slugmaid screen where users edit Mermaid Source, view the Rendered Diagram, and manage the Diagram Library.
_Avoid_: Landing page, dashboard, marketing page

**Source Panel**:
The collapsible Workspace panel where users edit Mermaid Source.
_Avoid_: Sidebar, code drawer, settings panel

**Tool Chrome**:
The compact persistent interface around the Workspace for naming, navigation, import, export, backup, help, and privacy actions.
_Avoid_: Hero header, marketing navigation, decorative shell

**Workspace Layout State**:
Browser-local UI preferences for the Workspace, such as collapsed panels or panel widths.
_Avoid_: Diagram state, Version History, Export data

**App Theme**:
The light or dark appearance of Slugmaid's interface based on the user's system preference.
_Avoid_: Mermaid theme, Diagram styling, settings theme

**Desktop-First Layout**:
A Workspace layout optimised for desktop use while remaining responsive on narrower screens.
_Avoid_: Mobile-first app, fixed desktop canvas

**Infinite Viewer Canvas**:
A navigable viewing surface for the Rendered Diagram with pan, zoom, and fit controls.
_Avoid_: Drawing canvas, visual editor, whiteboard

**Annotation**:
A user-authored note or mark placed on the Infinite Viewer Canvas over the Rendered Diagram.
_Avoid_: Mermaid Source, diagram node, source edit

**Text Annotation**:
An Annotation containing user-written text.
_Avoid_: Mermaid label, comment

**Arrow Annotation**:
An Annotation that points from one canvas position to another.
_Avoid_: Mermaid edge, connector

**Highlight Annotation**:
An Annotation that visually frames or emphasizes part of the Rendered Diagram.
_Avoid_: Mermaid style, selection

**Freehand Annotation**:
An Annotation drawn by the user as a freeform stroke.
_Avoid_: Shape, Mermaid line

**Annotation Mode**:
A Workspace mode where users create, select, move, edit, or delete Annotations.
_Avoid_: Default viewer mode, canvas editing

**Stable Editing Moment**:
A point when a Diagram change is meaningful enough to preserve in Version History.
_Avoid_: Keystroke, auto-save tick, debounce

**Version Restore**:
A user action that replaces the current Diagram with a state from Version History.
_Avoid_: Fork, duplicate, import

**Diagram Library**:
The user's browser-local collection of saved Diagrams.
_Avoid_: Workspace, cloud library, account

**Trash**:
A browser-local holding area for deleted Diagrams before permanent deletion.
_Avoid_: Archive, hidden category, backup

**Trash Retention Period**:
The five-day window before a Trash Diagram becomes eligible for permanent deletion.
_Avoid_: Archive duration, backup window

**Category**:
A user-defined label that groups Diagrams inside the Diagram Library.
_Avoid_: Folder, tag, collection

**Managed Category**:
A Category that can be renamed or deleted independently of Diagrams.
_Avoid_: Free-form label, folder

**Local-First Website**:
A hosted web application where Diagram data remains in the user's browser unless the user explicitly exports it.
_Avoid_: SaaS app, cloud editor, online workspace

**Local Diagram Store**:
The browser-local storage area that holds the Diagram Library.
_Avoid_: Database, backend, cloud storage

**Local Storage Notice**:
An unobtrusive message explaining that Diagram Library data is stored only in the user's browser.
_Avoid_: Privacy policy, onboarding tutorial, warning banner

**Local Data Reset**:
A destructive user action that clears Slugmaid data stored in the browser.
_Avoid_: Logout, account deletion, sync reset

**Privacy Page**:
A static page explaining Slugmaid's local-first data handling.
_Avoid_: Legal contract, account policy

**Local Error**:
An error shown to the user without sending Diagram data to an external service.
_Avoid_: Crash report, telemetry event, remote log

**Concurrent Local Edit**:
An edit to the Diagram Library made from another browser tab or window.
_Avoid_: Collaboration, sync conflict, multi-user edit

**Test-Driven Development**:
A development workflow where each behavior is introduced through a failing test before implementation.
_Avoid_: Test-after, bulk test plan, implementation test

**Process Documentation**:
A Diagram used to describe a workflow, system behaviour, or operational process.
_Avoid_: Whiteboard, drawing, model

## Relationships

- A **Diagram** has exactly one **Mermaid Source**
- A **Diagram** has exactly one name
- A **Diagram** may share its name with another **Diagram**
- Creating or renaming a **Diagram** to an existing name warns the user
- A **Diagram** records when it was created and last updated
- A **Diagram** has exactly one **Diagram Type**
- A **Diagram** may produce one **Rendered Diagram**
- **Source-First Editing** treats **Mermaid Source** as authoritative over the **Rendered Diagram**
- A **Last Valid Render** remains visible when the current **Mermaid Source** is invalid
- An **Export** is created from a **Diagram**
- An **Export** may be a **Mermaid Export**, **SVG Export**, or **PNG Export**
- A **Mermaid Export** excludes **Annotations**
- A **PNG Export** includes **Annotations**
- A **PNG Export** may use a transparent or solid **PNG Background**
- A **PNG Export** uses a preset **PNG Scale**
- An **SVG Export** may include or exclude **Annotations**
- An **SVG Export** is transparent by default and may include an explicit **SVG Background**
- Export annotation inclusion is chosen explicitly and is not controlled by the viewer annotation visibility toggle
- **Exports** include the whole Diagram content rather than the current viewer viewport
- **Export** filenames are based on the **Diagram** name and export format
- An **Import** uses Mermaid Source, not SVG or PNG files
- An **Import** creates new Diagrams by default
- Imported **Diagrams** receive only user-chosen **Categories**
- A **Replacement Import** must be explicitly chosen by the user
- A **Drag-and-Drop Import** accepts Mermaid Source files and Library Backup files
- A **Drag-and-Drop Import** rejects SVG and PNG files
- A **Clipboard Import** creates a new **Diagram**
- Pasting in the source editor changes the current **Mermaid Source** rather than creating an **Import**
- A **Library Backup** includes Diagrams, Categories, Annotations, Version History, and Trash
- A **Library Backup** is separate from Diagram-level **Exports**
- **Library Backup** filenames include the backup date
- A **Backup Import** merges into the existing **Diagram Library** by default
- A **Backup Import** replaces the existing **Diagram Library** only when explicitly chosen
- A **Clipboard Copy** may copy Mermaid Source, SVG markup, or PNG image data
- A **Diagram Duplicate** copies Mermaid Source, Categories, and Annotations, but not Version History
- **Keyboard Shortcuts** support common actions without defining a custom shortcut system
- **Local Auto-Save** preserves Mermaid Source whether or not it currently produces a Rendered Diagram
- **Version History** belongs to a Diagram and remains browser-local
- **Version History** keeps the five most recent previous Diagram states
- **Stable Editing Moments** create entries in **Version History**
- Completed Annotation edits are **Stable Editing Moments**
- A **Version Restore** replaces the current Diagram
- A **Version Restore** first preserves the current Diagram state in **Version History**
- **Version History** preserves Diagram state, including **Annotations**, but not generated Rendered Diagrams or transient viewer state
- **Mermaid Configuration** follows Mermaid's official configuration and theme system
- A **Theme Control** modifies **Mermaid Source** so styling remains portable
- The **App Theme** does not automatically change **Mermaid Configuration**
- A **Mermaid Documentation Link** points users to official Mermaid documentation instead of duplicating it inside Slugmaid
- The **Mermaid Version** is visible from an unobtrusive help or about area
- A **Starter Template** creates editable **Mermaid Source** for a new **Diagram**
- A **Sample Diagram** is created only when the **Diagram Library** is empty
- The **Workspace** is the first screen of Slugmaid
- The **Workspace** includes a collapsible **Diagram Library**
- The **Workspace** shows the **Source Panel** by default on desktop
- The **Source Panel** can be collapsed so the **Rendered Diagram** can fill more of the **Workspace**
- The **Diagram Library** and **Source Panel** collapse independently
- **Workspace Layout State** is remembered locally but excluded from **Version History**, **Exports**, and **Library Backup**
- The **Workspace** uses a **Desktop-First Layout**
- The **App Theme** follows the user's system light or dark preference
- The **Workspace** uses minimal **Tool Chrome**
- The **Rendered Diagram** is inspected through an **Infinite Viewer Canvas**
- An **Annotation** belongs to a **Diagram** but is not part of its **Mermaid Source**
- An **Annotation** is not anchored to Mermaid Source or Mermaid nodes
- An **Annotation** may be a **Text Annotation**, **Arrow Annotation**, **Highlight Annotation**, or **Freehand Annotation**
- **Annotation Mode** is separate from normal viewer navigation
- **Annotations** are visible by default and may be hidden in the viewer
- A **Diagram Library** contains zero or more **Diagrams**
- A **Diagram Library** includes **Trash**
- Deleting a **Diagram** moves it to **Trash**
- A **Trash** Diagram may be restored or permanently deleted
- A **Trash** Diagram is retained for five days
- Moving a **Diagram** to **Trash** warns the user about the **Trash Retention Period**
- Expired **Trash** Diagrams are permanently deleted on app load and when opening **Trash**
- A **Diagram** may belong to zero or more **Categories**
- A **Diagram** with zero **Categories** is uncategorised
- A **Category** can be used to browse the **Diagram Library**
- The **Diagram Library** sorts Diagrams by most recently updated by default
- A **Managed Category** may be renamed or deleted
- **Managed Category** names are unique case-insensitively
- Deleting a **Managed Category** does not delete any **Diagrams**
- **Process Documentation** is created and maintained as **Diagrams**
- A **Local-First Website** does not require accounts, subscriptions, or server-side Diagram storage
- The **Local Diagram Store** holds the **Diagram Library** in the user's browser
- A **Local Storage Notice** explains that clearing site data can remove the **Diagram Library**
- A **Local Data Reset** requires explicit confirmation and should suggest creating a **Library Backup** first
- A **Privacy Page** states that Slugmaid has no accounts and no server-side Diagram storage
- A **Local Error** is handled in the app and not reported to an external service
- A **Concurrent Local Edit** is handled best-effort with last write wins and a local warning when detected
- **Test-Driven Development** introduces behavior one vertical slice at a time

## Example dialogue

> **Dev:** "When a user opens Slugmaid, do we load their Diagram Library from our server?"
> **Domain expert:** "No. Slugmaid is a **Local-First Website**: the **Diagram Library** stays in the browser unless the user creates an **Export**."

## Flagged ambiguities

- "application" means **Local-First Website** for Slugmaid: hosted on the web, usable without login, and not backed by server-side Diagram storage.
- "store" means saving Diagrams in the **Diagram Library**, not central storage or a hosted database.
- **Category** is user organisation; **Diagram Type** is the Mermaid kind represented by the Diagram.
- Slugmaid wraps Mermaid rather than replacing Mermaid with its own diagramming language or drawing model.
- Mermaid is the authority for Mermaid Source validation.
- Any Mermaid Source supported by the installed Mermaid version is supported by Slugmaid.
- The Rendered Diagram is visually dominant, while Mermaid Source remains easy to edit.
- "sharing" was considered, but deferred because hosted public links conflict with the current **Local-First Website** boundary.
- Search across the **Diagram Library** is deferred from the initial scope.
- Command palette is deferred from the initial scope.
- PWA and offline-after-first-visit support are deferred from the initial scope.
- AI-assisted diagram generation or editing is deferred from the initial scope.
- Markdown export is deferred from the initial scope.
- Dedicated print support is deferred because users can print from PNG Export.
- Analytics are deferred from the initial scope.
- Direct local file-handle open/save is deferred from the initial scope.
- General app settings are deferred from the initial scope.
- Viewer minimap is deferred from the initial scope.
- Collaboration is deferred from the initial scope.
