// AutoTag — TaskPaper 3, run by ⌃⌥T from an Automator Quick Action.
// Goes through every line of the front TaskPaper document:
//   - skips lines tagged @done
//   - line ending in "!"  -> adds @p (priority)
//   - line ending in "?"  -> adds @q (question)
// Trailing tags are ignored when checking the last character, so
// "Call Bob? @today" counts as a question. Lines that already have the
// tag are left alone.

function tagLines(editor, options) {
	var outline = editor.outline;
	var trailingTags = /(\s+@[^\s(]+(\([^)]*\))?)+\s*$/;
	var controlChars = /[\u0000-\u0008\u000B-\u001F\u007F]/g;
	var added = 0;

	outline.groupUndoAndChanges(function () {
		outline.items.forEach(function (item) {
			if (item.hasAttribute('data-done')) return;

			// Drop invisible control characters first (e.g. a stray ⌃T typed
			// into the line as \u0014), then trailing tags.
			var text = item.bodyString.replace(controlChars, '')
				.replace(trailingTags, '').trim();
			if (item.getAttribute('data-type') === 'project') {
				text = text.replace(/:$/, '').trim();
			}

			var last = text.charAt(text.length - 1);
			var tag = last === '!' ? 'data-p' : last === '?' ? 'data-q' : null;
			if (tag && !item.hasAttribute(tag)) {
				item.setAttribute(tag, '');
				added++;
			}
		});
	});

	return added;
}

var TaskPaper = Application('TaskPaper');
var count = TaskPaper.documents[0].evaluate({ script: tagLines.toString() });

var app = Application.currentApplication();
app.includeStandardAdditions = true;
app.displayNotification(count + (count === 1 ? ' line' : ' lines') + ' tagged', {
	withTitle: 'AutoTag'
});
