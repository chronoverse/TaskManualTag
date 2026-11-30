# TaskManualTag

A script for [TaskPaper 3](https://www.taskpaper.com) on macOS that tags lines by how they end, when you press a keyboard shortcut:

- A line ending in `!` gets `@p` (priority) and turns **red**.
- A line ending in `?` gets `@q` (question) and turns **orange**.

```
- Call the bank!                 →  - Call the bank! @p
- Which plan is cheaper? @today  →  - Which plan is cheaper? @today @q
```

## Details

- It runs on the whole front document, one line at a time.
- Lines tagged `@done` are skipped, and lines that already have the tag aren't tagged again.
- Tags at the end of a line are ignored when checking the last character, so `Call Bob? @today` still gets `@q`.
- One ⌘Z undoes the whole run.
- The shortcut (⌃⌥T) comes from an Automator Quick Action, which is built into macOS. No extra app is needed.

## Files

| File | What it is |
| --- | --- |
| `AutoTag.js` | The script source (JavaScript for Automation) |
| `AutoTag.scpt` | The compiled script that the shortcut runs |
| `Default.less` | TaskPaper theme with the red and orange colors at the end |
| `TaskPaper Tagging Function.md` | Requirements and step-by-step setup |

## Setup

See [TaskPaper Tagging Function.md](TaskPaper%20Tagging%20Function.md) for setup. In short:

1. Copy `AutoTag.scpt` to `~/Library/Scripts/Applications/TaskPaper/`.
2. Copy `Default.less` to `~/Library/Application Support/TaskPaper/StyleSheets/` and choose the Default theme in TaskPaper. If you already have your own `Default.less`, paste the two rules from the end of this one into yours instead.
3. Make an Automator Quick Action that runs the script. Set it to receive no input in TaskPaper, and add a **Run Shell Script** action:

   ![Automator Quick Action: Workflow receives no input in TaskPaper, with a Run Shell Script action that runs osascript on AutoTag.scpt](images/Automator.png)

4. Save it as `AutoTag`. Then in **System Settings → Keyboard → Keyboard Shortcuts… → Services**, find AutoTag under General and give it a shortcut:

   ![System Settings, Keyboard Shortcuts, Services: AutoTag under General, ticked, with the shortcut Control-Option-T](images/Shortcut.png)

## License

[MIT](LICENSE)
