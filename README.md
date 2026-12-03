# To-Do Application

A to-do app (HTML, CSS, plain JavaScript) that loads tasks from an API and lets the user add, complete and delete them, with a completed count.

**API used:** `https://jsonplaceholder.typicode.com/todos?_limit=10` (no key needed). It does not save changes, so edits live in memory only.

- `js/api.js` - fetches the tasks from the API. Does not touch the DOM.
- `js/ui.js` - builds and redraws the HTML (list, count, loading/error/empty messages). Does not call fetch.
- `js/main.js` - holds the task data and connects `api.js` and `ui.js`.

Run with Live Server in VS Code (ES modules do not work on `file://`).
