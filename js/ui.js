
const listEl = document.getElementById("todo-list");
const statusEl = document.getElementById("status");
const countEl = document.getElementById("count");
const formMessageEl = document.getElementById("form-message");

function setStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.className = isError ? "status error" : "status";
}

export function showLoading() {
  listEl.innerHTML = "";
  countEl.textContent = "";
  setStatus("Loading tasks...");
}

export function showError(message) {
  listEl.innerHTML = "";
  countEl.textContent = "";
  setStatus(message, true);
}

export function showFormMessage(message) {
  formMessageEl.textContent = message;
}

export function renderTodos(todos, onToggle, onDelete) {
  listEl.innerHTML = "";

  const done = todos.filter((t) => t.completed).length;
  countEl.textContent = done + " of " + todos.length + " completed";

  if (todos.length === 0) {
    setStatus("No tasks yet. Add one above.");
    return;
  }

  setStatus("");

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = todo.completed ? "checked" : "";
    li.addEventListener("click", () => onToggle(todo.id));

    const title = document.createElement("span");
    title.textContent = todo.title;

    const del = document.createElement("button");
    del.type = "button";
    del.className = "delete";
    del.textContent = "\u00d7";
    del.setAttribute("aria-label", "Delete task");
    del.addEventListener("click", (event) => {
      event.stopPropagation();
      onDelete(todo.id);
    });

    li.append(title, del);
    listEl.appendChild(li);
  });
}

export function getFormElements() {
  return {
    form: document.getElementById("todo-form"),
    input: document.getElementById("todo-input"),
  };
}