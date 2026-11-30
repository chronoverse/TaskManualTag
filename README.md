# TaskManualTag

## Motivation of This Project
I have been using `TaskPaper` to manage my work tasks for a long time. The 
**majority** of my work tasks were created during the discussions in the 
meetings. So `TaskPaper` served both as my note taker and task manager. 

At the end of the meetings or at the end of the day, I needed to quickly
find what I need to work on without reading every line I typed. To make
the lines stand out, I tag the tasks I needed clarification or follow up 
with `@q` and with `@p` for the tasks I need to work on immediately.
In the middle of note taking, tagging the line broke my flow.

For the rationale of the current implementation see the bottom of this file.

## TaskManualTag Script
A script for [TaskPaper 3](https://www.taskpaper.com) on macOS that tags lines by how they end, when you press a keyboard shortcut:

- A line ending in `!` gets `@p` (priority) and turns **red**.
- A line ending in `?` gets `@q` (question) and turns **orange**.

```
- Call the bank!              →  - Call the bank! @p
- Which plan is cheaper?      →  - Which plan is cheaper? @q
```

The built-in style sheet capability of `TaskPaper` will render 
the lines with tags to the assigned color.

## Details

- The script runs on the whole front document, one line at a time.
- Lines tagged `@done` are skipped, and lines that already have the tag aren't tagged again.
- Tags at the end of a line are ignored when checking the last character, so `Call Bob? @today` still gets `@q`.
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

## Why This Approach
`TaskPaper` does not generate any events to trigger a script natively. So
my original thoughts on `AutoTag` would not work. With all the constraints 
and my desire to keep things simple, I did the next best thing.

## Acknowledgments
Built with help from [Claude Code](https://claude.com/claude-code), Anthropic's AI coding assistant.
