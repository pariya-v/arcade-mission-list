// ==============================
// DOM Elements
// ==============================

const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const dueDateInput = document.querySelector("#due-date-input");
const priorityInput = document.querySelector("#priority-input");

const todoList = document.querySelector("#todo-list");
const todoCount = document.querySelector("#todo-count");
const emptyState = document.querySelector("#empty-state");

const filterButtons = document.querySelectorAll("[data-filter]");
const clearCompletedButton = document.querySelector("#clear-completed");

// ==============================
// Application State
// ==============================

const STORAGE_KEY = "todos";

let todos = loadTodos();
let currentFilter = "all";

// ==============================
// Event Listeners
// ==============================

todoForm.addEventListener("submit", handleAddTodo);
todoList.addEventListener("click", handleTodoListClick);
clearCompletedButton.addEventListener("click", clearCompletedTodos);

filterButtons.forEach(function (button) {
  button.addEventListener("click", handleFilterChange);
});

// ==============================
// Event Handlers
// ==============================

function handleAddTodo(event) {
  event.preventDefault();

  const todoText = todoInput.value.trim();
  const dueDate = dueDateInput.value;
  const priority = priorityInput.value;

  if (todoText === "") {
    return;
  }

  const newTodo = {
    id: Date.now(),
    text: todoText,
    dueDate,
    priority,
    completed: false,
  };

  todos.push(newTodo);

  todoInput.value = "";
  dueDateInput.value = "";
  priorityInput.value = "medium";
  todoInput.focus();

  updateApp();
}

function handleTodoListClick(event) {
  const listItem = event.target.closest("li");

  if (!listItem) {
    return;
  }

  const todoId = Number(listItem.dataset.id);

  if (event.target.matches('input[type="checkbox"]')) {
    toggleTodo(todoId);
  }

  if (event.target.matches('[data-action="delete"]')) {
    deleteTodo(todoId);
  }
}

function handleFilterChange(event) {
  currentFilter = event.currentTarget.dataset.filter;

  updateFilterButtons();
  renderTodos();
}

// ==============================
// Todo Actions
// ==============================

function toggleTodo(id) {
  const selectedTodo = todos.find(function (todo) {
    return todo.id === id;
  });

  if (!selectedTodo) {
    return;
  }

  selectedTodo.completed = !selectedTodo.completed;

  updateApp();
}

function deleteTodo(id) {
  todos = todos.filter(function (todo) {
    return todo.id !== id;
  });

  updateApp();
}

function clearCompletedTodos() {
  todos = todos.filter(function (todo) {
    return !todo.completed;
  });

  updateApp();
}

// ==============================
// Filtering
// ==============================

function getFilteredTodos() {
  if (currentFilter === "active") {
    return todos.filter(function (todo) {
      return !todo.completed;
    });
  }

  if (currentFilter === "completed") {
    return todos.filter(function (todo) {
      return todo.completed;
    });
  }

  return todos;
}

// ==============================
// Rendering
// ==============================

function renderTodos() {
  todoList.innerHTML = "";

  const filteredTodos = getFilteredTodos();

  filteredTodos.forEach(function (todo) {
    const todoElement = createTodoElement(todo);

    todoList.appendChild(todoElement);
  });

  updateEmptyState(filteredTodos);
  updateTodoCount();
  updateClearCompletedButton();
}

function createTodoElement(todo) {
  const listItem = document.createElement("li");
  const checkbox = document.createElement("input");
  const taskContent = document.createElement("div");
  const todoText = document.createElement("p");
  const taskDetails = document.createElement("div");
  const dueDate = document.createElement("span");
  const priority = document.createElement("span");
  const deleteButton = document.createElement("button");

  // Todo row
  listItem.dataset.id = todo.id;
  listItem.className =
    "group flex items-center gap-4 border border-slate-800 bg-[#080c14] px-4 py-4 transition hover:border-blue-500/40 hover:bg-[#0a101c]";

  // Checkbox
  checkbox.type = "checkbox";
  checkbox.checked = todo.completed;
  checkbox.className = "h-4 w-4 shrink-0 cursor-pointer accent-blue-500";

  // Task content
  taskContent.className = "min-w-0 flex-1";

  // Task name
  todoText.textContent = todo.text;
  todoText.className =
    "break-words text-sm font-semibold tracking-wide text-slate-200 transition";

  // Task details
  taskDetails.className = "mt-2 flex flex-wrap items-center gap-2";

  // Due date
  dueDate.textContent = todo.dueDate
    ? formatDueDate(todo.dueDate)
    : "No due date";

  dueDate.className =
    "border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-500";

  // Priority
  priority.textContent = todo.priority;
  priority.className =
    "border px-2 py-1 text-xs font-semibold tracking-wide uppercase";

  setPriorityColor(priority, todo.priority);

  // Delete button
  deleteButton.type = "button";
  deleteButton.dataset.action = "delete";
  deleteButton.textContent = "Delete";
  deleteButton.className =
    "shrink-0 border border-transparent px-2 py-1 text-xs font-semibold text-slate-600 uppercase transition hover:border-rose-500/30 hover:bg-rose-500/10 hover:text-rose-400";

  // Completed style
  if (todo.completed) {
    todoText.classList.add(
      "text-slate-600",
      "line-through",
      "decoration-slate-600",
    );

    listItem.classList.add("opacity-60");
  }

  // Assemble task details
  taskDetails.appendChild(dueDate);
  taskDetails.appendChild(priority);

  // Assemble task content
  taskContent.appendChild(todoText);
  taskContent.appendChild(taskDetails);

  // Assemble todo row
  listItem.appendChild(checkbox);
  listItem.appendChild(taskContent);
  listItem.appendChild(deleteButton);

  return listItem;
}

function updateTodoCount() {
  const activeTodos = todos.filter(function (todo) {
    return !todo.completed;
  });

  const amount = activeTodos.length;
  const unit = amount === 1 ? "task" : "tasks";

  todoCount.textContent = `Remain ${amount} ${unit}`;
}

function updateEmptyState(filteredTodos) {
  const hasNoTodos = filteredTodos.length === 0;

  emptyState.classList.toggle("hidden", !hasNoTodos);
}

function updateFilterButtons() {
  filterButtons.forEach(function (button) {
    const isActive = button.dataset.filter === currentFilter;

    button.classList.toggle("border-blue-500", isActive);
    button.classList.toggle("bg-blue-600", isActive);
    button.classList.toggle("text-white", isActive);

    button.classList.toggle("border-slate-800", !isActive);
    button.classList.toggle("bg-transparent", !isActive);
    button.classList.toggle("text-slate-500", !isActive);
    button.classList.toggle("hover:border-slate-600", !isActive);
    button.classList.toggle("hover:text-slate-300", !isActive);
  });
}

function updateClearCompletedButton() {
  const hasCompletedTodo = todos.some(function (todo) {
    return todo.completed;
  });

  clearCompletedButton.disabled = !hasCompletedTodo;

  clearCompletedButton.classList.toggle("opacity-40", !hasCompletedTodo);
  clearCompletedButton.classList.toggle(
    "cursor-not-allowed",
    !hasCompletedTodo,
  );
}

// ==============================
// UI Helpers
// ==============================

function setPriorityColor(element, priority) {
  if (priority === "high") {
    element.classList.add(
      "border-rose-500/40",
      "bg-rose-500/10",
      "text-rose-400",
    );

    return;
  }

  if (priority === "medium") {
    element.classList.add(
      "border-amber-400/40",
      "bg-amber-400/10",
      "text-amber-300",
    );

    return;
  }

  element.classList.add(
    "border-cyan-400/40",
    "bg-cyan-400/10",
    "text-cyan-300",
  );
}

function formatDueDate(dateString) {
  const date = new Date(`${dateString}T00:00:00`);

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// ==============================
// Local Storage
// ==============================

function loadTodos() {
  const savedTodos = localStorage.getItem(STORAGE_KEY);

  if (!savedTodos) {
    return [];
  }

  return JSON.parse(savedTodos);
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

// ==============================
// Application Update
// ==============================

function updateApp() {
  saveTodos();
  renderTodos();
}

// ==============================
// Application Start
// ==============================

updateFilterButtons();
renderTodos();
