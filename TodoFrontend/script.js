// Shared script for login, register, and todos pages
const SERVER_URL = "http://localhost:8080";
const token = localStorage.getItem("token");

// Login page logic
function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch(`${SERVER_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    })
    .then(async response => {
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Login failed");
        }

        return data;
    })
    .then(data => {
        // Use data.Token if your backend returns "Token"
        localStorage.setItem("token", data.token || data.Token);

        window.location.href = "todos.html";
    })
    .catch(error => {
        alert(error.message);
    });
}

// Register page logic
function register() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch(`${SERVER_URL}/auth/register`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({email, password})
    })
    .then(response => {
        if(response.ok) {
            alert("Registration Successful!, Please Login!");
            window.location.href = "login.html"
        } else {
            return response.json().then(data => { throw new Error(data.message || "Registration failed")})
        }
    }).catch(error => {
        alert(error.message);
    })
}

// Todos page logic
// Todos page logic
function createTodoCard(todo) {
    const card = document.createElement("div");
    card.className = "todo-card";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.isCompleted;
    checkbox.addEventListener("change", function () {
        const updatedTodo = {...todo, isCompleted: checkbox.checked}
        updateTodoStatus(updatedTodo);
    });

    const span = document.createElement("span");
    span.textContent = todo.title;

    if(todo.isCompleted) {
        span.style.textDecoration = "line-through";
        span.style.color = "#aaa";
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.onclick = function () { deleteTodo(todo.id); };
    card.appendChild(checkbox);
    card.appendChild(span);
    card.appendChild(deleteBtn);
    return card;
}
function loadTodos() {

    if (!token) {
        alert("Please login first!");
        window.location.href = "login.html";
        return;
    }

    fetch(`${SERVER_URL}/todo`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    .then(async response => {
        if (!response.ok) {
            throw new Error("Failed to load todos");
        }

        return response.json();
    })
    .then(todos => {
        const todoList = document.getElementById("todo-list");
        todoList.innerHTML = "";

        if (!todos || todos.length === 0) {
            todoList.innerHTML = "<p>No todos found. Add a new todo!</p>";
            return;
        }

        todos.forEach(todo => {
            todoList.appendChild(createTodoCard(todo));
        });
    })
    .catch(error => {
        alert(error.message);
        document.getElementById("todo-list").innerHTML =
            "<p>Error loading todos.</p>";
    });
}
function addTodo() {
    const input = document.getElementById("new-todo");
    const todoText = input.value.trim();

    if (todoText === "") {
        alert("Please enter a todo");
        return;
    }

    fetch(`${SERVER_URL}/todo/create`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({
            title: todoText,
            isCompleted: false
        })
    })
    .then(async response => {
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to create todo");
        }

        return data;
    })
    .then(() => {
        input.value = "";
        loadTodos();
    })
    .catch(error => {
        alert(error.message);
    });
}

function updateTodoStatus(todo) {
fetch(`${SERVER_URL}/todo`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", 
            Authorization: `Bearer ${token}` 
    },
    body : JSON.stringify(todo)})
 
    .then(async response => {
    if (!response.ok) {
        throw new Error("Failed to update todo");
    }

    return response.json();
})
    .then(() => {loadTodos();})
    .catch(error => {
    alert(error.message);
})
}
// Login page logic
function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch(`${SERVER_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    })
    .then(async response => {
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Login failed");
        }

        return data;
    })
    .then(data => {
        // Use data.Token if your backend returns "Token"
        localStorage.setItem("token", data.token || data.Token);

        window.location.href = "todos.html";
    })
    .catch(error => {
        alert(error.message);
    });
}

// Register page logic
function register() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch(`${SERVER_URL}/auth/register`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({email, password})
    })
    .then(response => {
        if(response.ok) {
            alert("Registration Successful!, Please Login!");
            window.location.href = "login.html"
        } else {
            return response.json().then(data => { throw new Error(data.message || "Registration failed")})
        }
    }).catch(error => {
        alert(error.message);
    })
}

// Todos page logic
// Todos page logic
function createTodoCard(todo) {
    const card = document.createElement("div");
    card.className = "todo-card";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.isCompleted;
    checkbox.addEventListener("change", function () {
        const updatedTodo = {...todo, isCompleted: checkbox.checked}
        updateTodoStatus(updatedTodo);
    });

    const span = document.createElement("span");
    span.textContent = todo.title;

    if(todo.isCompleted) {
        span.style.textDecoration = "line-through";
        span.style.color = "#aaa";
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.onclick = function () { deleteTodo(todo.id); };
    card.appendChild(checkbox);
    card.appendChild(span);
    card.appendChild(deleteBtn);
    return card;
}
function loadTodos() {

    if (!token) {
        alert("Please login first!");
        window.location.href = "login.html";
        return;
    }

    fetch(`${SERVER_URL}/todo`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    .then(async response => {
        if (!response.ok) {
            throw new Error("Failed to load todos");
        }

        return response.json();
    })
    .then(todos => {
        const todoList = document.getElementById("todo-list");
        todoList.innerHTML = "";

        if (!todos || todos.length === 0) {
            todoList.innerHTML = "<p>No todos found. Add a new todo!</p>";
            return;
        }

        todos.forEach(todo => {
            todoList.appendChild(createTodoCard(todo));
        });
    })
    .catch(error => {
        alert(error.message);
        document.getElementById("todo-list").innerHTML =
            "<p>Error loading todos.</p>";
    });
}
function addTodo() {
    const input = document.getElementById("new-todo");
    const todoText = input.value.trim();

    if (todoText === "") {
        alert("Please enter a todo");
        return;
    }

    fetch(`${SERVER_URL}/todo/create`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({
            title: todoText,
            isCompleted: false
        })
    })
    .then(async response => {
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to create todo");
        }

        return data;
    })
    .then(() => {
        input.value = "";
        loadTodos();
    })
    .catch(error => {
        alert(error.message);
    });
}

function updateTodoStatus(todo) {
fetch(`${SERVER_URL}/todo`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", 
            Authorization: `Bearer ${token}` 
    },
    body : JSON.stringify(todo)})
 
    .then(async response => {
    if (!response.ok) {
        throw new Error("Failed to update todo");
    }

    return response.json();
})
    .then(() => {loadTodos();})
    .catch(error => {
    alert(error.message);
})
}

function deleteTodo(id) {

    const token = localStorage.getItem("token");

    fetch(`${SERVER_URL}/todo/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to delete todo");
        }

        loadTodos();
    })
    .catch(error => {
        alert(error.message);
    });
}

// Page-specific initializations
document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("todo-list")) {
        loadTodos();
    }
});


// Page-specific initializations
document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("todo-list")) {
        loadTodos();
    }
});
