const listEl = document.getElementById("todo-list");
const statusEl = document.getElementById("status");
const countEl = document.getElementById("count");
const formMessageEl = document.getElementById("form-message");

function setStatus(message, isError) {
  statusEl.textContent = message;
  if (isError) {
    statusEl.className = "status error";
  } else {
    statusEl.className = "status";
  }
}

export function showLoading() {
  listEl.innerHTML = "";
  countEl.textContent = "";
  setStatus("Loading tasks...", false);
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

  let done = 0;
  for (let i = 0; i < todos.length; i++) {
    if (todos[i].completed) {
      done = done + 1;
    }
  }

  countEl.textContent = done + " of " + todos.length + " completed";

  if (todos.length === 0) {
    setStatus("No tasks yet. Add one above.", false);
    return;
  }

  setStatus("", false);

  for (let i = 0; i < todos.length; i++) {
    const todo = todos[i];

    const li = document.createElement("li");
    if (todo.completed) {
      li.className = "checked";
    } else {
      li.className = "";
    }

    li.addEventListener("click", function () {
      onToggle(todo.id);
    });

    const title = document.createElement("span");
    title.textContent = todo.title;

    const del = document.createElement("button");
    del.type = "button";
    del.className = "delete";
    del.textContent = "×";
    del.setAttribute("aria-label", "Delete task");

    del.addEventListener("click", function (event) {
      event.stopPropagation();
      onDelete(todo.id);
    });

    li.appendChild(title);
    li.appendChild(del);
    listEl.appendChild(li);
  }
}

export function getFormElements() {
  return {
    form: document.getElementById("todo-form"),
    input: document.getElementById("todo-input"),
  };
}