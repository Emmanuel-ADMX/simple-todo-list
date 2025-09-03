const MAX_ITEMS = 8;
const MIN_CHARACTERS = 3;

// DOM elements
const btn = document.getElementById("btn");
const input = document.getElementById("new-todo");
const form = document.getElementById("user-input");
const list = document.getElementById("todo-list");

const todos = readTodos();
todos.forEach(createTodo);

// Load todos from local storage
function readTodos() {
    const todosJSON = localStorage.getItem("todos");
    if (todosJSON === null)
        return [];
    return JSON.parse(todosJSON);
}

// Save todos to local storage
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function handleSubmit(e) {
    e.preventDefault();
    if (todos.length >= MAX_ITEMS) {
        alert(`The maximum number of items is ${MAX_ITEMS}. Remove an item to add a new one.`);
        return;
    }
    const inputText = input.value;
    if (inputText.length < MIN_CHARACTERS){
        alert(`Type at least ${MIN_CHARACTERS} characters for your todo.`)
        return;
    }
    const newTodo = {
        text: inputText,
        completed: false,
    };
    createTodo(newTodo);
    todos.push(newTodo);
    saveTodos();
    input.value = "";
}

function createTodo(todo) {
    const newLI = document.createElement("li");
    newLI.append(todo.text);
    if (todo.completed) newLI.classList.add("completed");

    // "Toggle status" functionality
    newLI.addEventListener("click", function (e) {
        if (todo.completed) {
            newLI.classList.remove("completed");
            todo.completed = false;
        } else {
            newLI.classList.add("completed");
            todo.completed = true;
        }
        saveTodos();
    });

    // Create the "X" button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "✖";
    deleteBtn.className = "cross-btn";

    // Delete handler
    deleteBtn.addEventListener("click", function (e) {
        e.stopPropagation(); // Prevent triggering li click events
        if (confirm("Are you sure you want to delete this item?")) {
            // Remove from todos array
            const idx = Array.from(list.children).indexOf(newLI);
            todos.splice(idx, 1);
            saveTodos();
            // Remove from DOM
            newLI.remove();
        }
    });

    newLI.appendChild(deleteBtn);
    list.append(newLI);
}

form.addEventListener("submit", handleSubmit);
