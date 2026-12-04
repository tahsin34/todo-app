import { fetchTodos } from "./api.js";
import {
  showLoading,
  showError,
  showFormMessage,
  renderTodos,
  getFormElements,
} from "./ui.js";

let todos = [];
let nextId = 1000;

function refresh() {
  renderTodos(todos, handleToggle, handleDelete);
}

function handleToggle(id) {
  for (let i = 0; i < todos.length; i++) {
    if (todos[i].id === id) {
      todos[i].completed = !todos[i].completed;
      break;
    }
  }
  refresh();
}

function handleDelete(id) {
  const newTodos = [];
  for (let i = 0; i < todos.length; i++) {
    if (todos[i].id !== id) {
      newTodos.push(todos[i]);
    }
  }
  todos = newTodos;
  refresh();
}

function handleAdd(title) {
  const newTodo = {
    id: nextId,
    title: title,
    completed: false,
  };
  nextId = nextId + 1;
  todos.unshift(newTodo);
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

const elements = getFormElements();
const form = elements.form;
const input = elements.input;

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const title = input.value.trim();

  if (title === "") {
    showFormMessage("Please type a task title before adding.");
    return;
  }

  showFormMessage("");
  handleAdd(title);
  input.value = "";
});

init();