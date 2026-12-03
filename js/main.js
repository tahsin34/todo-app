
import { fetchTodos } from "./api.js";
import {
  showLoading,
  showError,
  showFormMessage,
  renderTodos,
  getFormElements,
} from "./ui.js";

let todos = [];
let nextId = 1000; // local ids for tasks added by the user

function refresh() {
  renderTodos(todos, handleToggle, handleDelete);
}

function handleToggle(id) {
  todos = todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
  refresh();
}

function handleDelete(id) {
  todos = todos.filter((t) => t.id !== id);
  refresh();
}

function handleAdd(title) {
  todos = [{ id: nextId++, title, completed: false }, ...todos];
  refresh();
}

async function init() {
  showLoading();
  try {
    todos = await fetchTodos();
    refresh();
  } catch (error) {
    showError("Could not load tasks. Please check your connection and try again.");
  }
}

const { form, input } = getFormElements();
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = input.value.trim();

  if (!title) {
    showFormMessage("Please type a task title before adding.");
    return;
  }

  showFormMessage("");
  handleAdd(title);
  input.value = "";
});

init();
