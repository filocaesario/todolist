// data awal
let todos = [
    { text: "Belajar Javascript", completed: false },
    { text: "Makan Malam", completed: false },
];

// simpan ke localStorage
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

// Ambil dari localStorage
function loadTodos() {
    const stored = localStorage.getItem("todos");
    if (stored) {
        todos = JSON.parse(stored);
    }
}

// Render daftar todo
function renderTodos(filter = "all") {
    const list = document.getElementById("todo-list");
    list.innerHTML = "";

    let filteredTodos = todos;
    if (filter === "completed") {
        filteredTodos = todos.filter(t => t.completed);
    } else if (filter === "incomplete") {
        filteredTodos = todos.filter(t => !t.completed);
    }

    filteredTodos.forEach((todo, index) => {
    const tr = document.createElement("tr");

    const tdText = document.createElement("td");
    tdText.innerHTML = `<span style="text-decoration: ${todo.completed ? "line-through" : "none"}">${todo.text}</span>`;

    const tdActions = document.createElement("td");
    tdActions.innerHTML = `
        <button type="button" class="" onclick="toggleComplete(${index})">CEKLIS</button>
        <button type="button" class="" onclick="editTodo(${index})">EDIT</button>
        <button type="button" class="" onclick="deleteTodo(${index})">DELETE</button>
    `;

    tr.appendChild(tdText);
    tr.appendChild(tdActions);
    list.appendChild(tr);
});

}

// Tambah Todo
document.getElementById("add-btn").addEventListener("click", () => {
    const input = document.getElementById("todo-input");
    if (input.value.trim() !== "") {
        todos.push({ text: input.value, completed: false });
        input.value = "";
        saveTodos();
        renderTodos();
    }
});

// Toggle selesai
function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodos();
}

// Edit todo
function editTodo(index) {
    const newText = prompt("Edit todo:", todos[index].text);
    if (newText !== null && newText.trim() !== "") {
        todos[index].text = newText;
        saveTodos();
        renderTodos();
    }
}

// Hapus todo
function deleteTodo(index) {
    todos.splice(index, 1);
    saveTodos();
    renderTodos();
}

// Filter tombol
document.getElementById("filter-all").addEventListener("click", () => renderTodos("all"));
document.getElementById("filter-completed").addEventListener("click", () => renderTodos("completed"));
document.getElementById("filter-incomplete").addEventListener("click", () => renderTodos("incomplete"));

// Inisialisasi
loadTodos();
renderTodos();