# ClassicForge

Drag-and-drop studio for **eMule-** and **HexChat-style** Windows GUIs. Design menus, toolbars, splitters, list views, IRC trees, chat logs, and nick lists in the browser or a desktop window.

## Website (designer)

```bash
npm start
```

Open [http://localhost:4173](http://localhost:4173). The landing page is `/`, the studio is `/designer.html`.

- Drag widgets from the left onto boxes, tabs, or splitters
- **eMule template** / **HexChat template** load full starter windows
- Themes: eMule, HexChat, Windows 2000, Luna XP
- Export a standalone HTML mock, or save/load JSON
- Designs autosave in `localStorage`

## Desktop app + NSIS installer

Requires Node.js 18+ on Windows.

```bash
npm install
npm run dist
```

The installer is written to `dist/ClassicForge-Setup-1.0.0.exe` (NSIS, x64, custom install directory, desktop and Start Menu shortcuts).

Run unpackaged:

```bash
npx electron .
```

## Keyboard

| Key | Action |
| --- | --- |
| Delete | Remove selected widget |
| Ctrl+Z / Ctrl+Y | Undo / redo |
| Ctrl+D | Duplicate |
| Ctrl+S | Save JSON |
| Ctrl+E | Export HTML |
| Esc | Close preview |

Double-click the window title bar in the canvas to rename it.
