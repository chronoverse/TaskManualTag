# TaskPaper AutoTag

Script for TaskPaper 3 that tags lines ending in `!` with `@p` (shown red) and lines ending in `?` with `@q` (shown orange). It skips `@done` lines. The user runs it with **⌃⌥T** through an Automator Quick Action (`~/Library/Services/AutoTag.workflow`) that runs `osascript` on the live `AutoTag.scpt`.

The requirements and setup steps are in `TaskPaper Tagging Function.md`. Keep that file current when anything changes.

## Files

| In this folder | Live copy (the one in use) |
| --- | --- |
| `AutoTag.js` (JXA source) | — |
| `AutoTag.scpt` (compiled) | `~/Library/Scripts/Applications/TaskPaper/AutoTag.scpt` |
| `images/` (setup screenshots: `Automator.png`, `Shortcut.png`, shown in `TaskPaper Tagging Function.md`) | — |
| `Default.less` (theme; AutoTag colors at the end) | `~/Library/Application Support/TaskPaper/StyleSheets/Default.less` |

Copies don't sync. After editing, update the live copy:

```sh
osacompile -l JavaScript -o AutoTag.scpt AutoTag.js
cp AutoTag.scpt ~/Library/Scripts/Applications/TaskPaper/
cp Default.less ~/Library/Application\ Support/TaskPaper/StyleSheets/
```

## How the script works

- JXA calls `TaskPaper.documents[0].evaluate({script: tagLines.toString()})`, and `tagLines(editor, options)` runs inside TaskPaper.
- Tags are attributes: `data-p`, `data-q`, `data-done`.
- Before checking the last character, control characters (`\u0000`–`\u001F` except tab/newline, and `\u007F`) are removed, then trailing tags are stripped from `bodyString` (and the `:` from projects).
- Changes are wrapped in `outline.groupUndoAndChanges`, so one ⌘Z undoes a run.
- Theme selectors: `item[data-p] > run[content]` and `item[data-q] > run[content]`.

## Conventions

- Keep file names short (the AutoTag name was the user's choice).
- The theme colors live in `Default.less` (the user chose this on 2026-11-29). A TaskPaper update could replace it; if the colors vanish, re-copy it from this folder.
- The repo is public at github.com/chronoverse/TaskManualTag (since 2026-11-29). Commits use the GitHub noreply email set in this repo's git config. This file (`CLAUDE.md`) is tracked and public too, so keep personal details out of it. The branch `local-history` holds the pre-public commits and must never be pushed. Push only when the user asks.
- Ask before running exploratory commands in `~/Library` or `/Applications`.
- The user makes the Quick Action and sets the shortcut in System Settings themselves. Don't change Automator workflows or keyboard shortcuts.
