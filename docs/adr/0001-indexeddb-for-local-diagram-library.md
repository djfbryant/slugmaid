# IndexedDB for Local Diagram Library

Slugmaid stores the Diagram Library in browser-local IndexedDB, accessed through Dexie, rather than localStorage or server-side storage. The app needs structured local data for Diagrams, Categories, Annotations, Version History, Trash, and backups; IndexedDB supports that shape without introducing accounts, subscriptions, or central storage, while Dexie keeps transactions, schema versions, and local queries manageable.
