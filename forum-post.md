Title: Auto-tag lines ending in `!` or `?` with one shortcut (red/orange highlighting)

---

I take most of my meeting notes in TaskPaper, and many of my tasks come out of those discussions. At the end of a meeting I want to see right away what needs follow-up, without rereading every line. But stopping mid-sentence to type a tag broke my flow.

So I wrote a small script that tags lines from the punctuation I already type:

- A line ending in `!` gets `@p` (priority) and shows in **red**.
- A line ending in `?` gets `@q` (question) and shows in **orange**.

```
- Call the bank!              →  - Call the bank! @p
- Which plan is cheaper?      →  - Which plan is cheaper? @q
```

Press ⌃⌥T and it tags the whole front document in one pass:

- Lines tagged `@done` are skipped, and lines already tagged aren't tagged twice.
- Tags at the end of a line are ignored when checking the last character, so `Call Bob? @today` still gets `@q`.
- One ⌘Z undoes the whole run.
- Works on tasks, notes and projects at any indent level.

The colors come from two rules in the theme (`run[content]` syntax, TaskPaper 3.2+):

```less
item[data-p] > run[content] { color: rgb(220, 50, 47); }
item[data-q] > run[content] { color: rgb(230, 130, 20); }
```

**Shortcut:** TaskPaper doesn't fire events a script can hook into, so it can't tag as you type. Instead, a macOS Automator Quick Action (limited to TaskPaper) runs the script, and System Settings gives it a keyboard shortcut. No extra app is needed. The setup steps, with screenshots, are in the repo.

**Tip:** a saved search for `@p or @q` gives you a quick list of everything to follow up on after a meeting.

Code, theme and setup steps (MIT license): https://github.com/chronoverse/TaskManualTag

I built it with help from Claude Code. Feedback and ideas are welcome!
