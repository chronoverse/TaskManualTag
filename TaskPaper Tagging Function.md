## Requirement of a TaskPaper App tagging function

- Make use of the TaskPaper's script customization capability. 
- Write a function which go through every line of the task paper document and do the following,
	- If the line contains the '@done', don't do anything.
	- If the line ends with exclaimation mark, tag line with '@p' for priority.
	- If the line ends with a questions mark, tag the line with '@q' for question.

- Config the priority line to display in red.
- Config the question line to display in orange.

- Need advice to trigger this function with a keyboard short cut.

## Setup

Press **⌃⌥T** (Control-Option-T) in TaskPaper to run it. The shortcut comes from an Automator Quick Action, which is built into macOS. No extra app is needed.

### Files

| File | Purpose | Live copy (the one in use) |
| --- | --- | --- |
| `AutoTag.js` | Script source, for reading and editing | — |
| `AutoTag.scpt` | Compiled script that the Quick Action runs | `~/Library/Scripts/Applications/TaskPaper/AutoTag.scpt` |
| `Default.less` | Theme: @p in red, @q in orange (added at the end) | `~/Library/Application Support/TaskPaper/StyleSheets/Default.less` |

The copies in this folder are backups. Edit the live copies, or copy changes over after editing here.

### Steps

1. Copy `AutoTag.scpt` to `~/Library/Scripts/Applications/TaskPaper/` (done).
2. Copy `Default.less` to `~/Library/Application Support/TaskPaper/StyleSheets/` (done), then choose the Default theme inside TaskPaper (done).
3. Make the Quick Action in Automator:
	1. Open Automator (in Applications) and choose **File → New → Quick Action**.
	2. At the top, set **Workflow receives** to `no input`, and set **in** to `TaskPaper.app`. This makes the action show up only in TaskPaper.
	3. In the action library on the left, search for **Run Shell Script** and drag it into the workflow.
	4. Replace the text in the action with:
	   `osascript ~/Library/Scripts/Applications/TaskPaper/AutoTag.scpt`
	5. Choose **File → Save** and name it `AutoTag`. Automator saves it to `~/Library/Services/AutoTag.workflow`.

	The finished Quick Action, before saving:

	![Automator Quick Action: Workflow receives no input in TaskPaper, with a Run Shell Script action that runs osascript on AutoTag.scpt](images/Automator.png)

4. Give it the shortcut:
	1. Open **System Settings → Keyboard → Keyboard Shortcuts… → Services**.
	2. Under **General**, find **AutoTag**. Make sure its box is ticked.
	3. Double-click the right side of the AutoTag row and press **⌃⌥T**.
	4. If the shortcut doesn't stick, another app or macOS is already using it. Pick another key combination.

	AutoTag under General, ticked, with ⌃⌥T:

	![System Settings, Keyboard Shortcuts, Services: AutoTag under General, ticked, with the shortcut Control-Option-T](images/Shortcut.png)

5. Test it: in TaskPaper, type `Test?` on a line and press ⌃⌥T. The line gets @q and turns orange.
	- On the first run, macOS asks whether TaskPaper can control TaskPaper. Click Allow.
	- If ⌃⌥T does nothing, run it once from the menu with **TaskPaper → Services → AutoTag**. Then try the shortcut again.

### After editing the script

Recompile, then copy it to the folder the Quick Action runs from:

```sh
osacompile -l JavaScript -o AutoTag.scpt AutoTag.js
cp AutoTag.scpt ~/Library/Scripts/Applications/TaskPaper/
```

### Behaviour

- Each run tags every line in the front document.
- Lines tagged @done are skipped. Lines that already have the tag are not tagged again.
- Trailing tags are ignored when checking the last character, so `Call Bob? @today` gets @q.
- Invisible control characters are ignored too. For example, a stray Control-T typed into a line won't stop `How to define!` from getting @p.
- One ⌘Z undoes the whole run. A notification shows how many lines were tagged.
