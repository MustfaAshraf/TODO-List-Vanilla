let todos = [];
let searchTerm = '';
let filter = 'all'; 

const date = document.getElementById('date-display');
const search = document.getElementById('search-input');
const todoList = document.getElementById('todo-list');
const input = document.getElementById('todo-input');
const addButton = document.getElementById('add-btn');

const filterButtons = document.querySelectorAll('.filter-btn'); 
date.textContent = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

function handleAdd() {
    const value = input.value.trim();
    if (!value) return;

    const newTodo = {
        id: Date.now(),
        title: value,
        achieved: false,
    };

    todos.push(newTodo);
    input.value = "";
    renderTodos();
}

function handleDelete(id) {
    todos = todos.filter((todo) => todo.id !== id);
    renderTodos();
}

function handleToggle(id) {
    todos = todos.map((todo) => todo.id === id ? { ...todo, achieved: !todo.achieved } : todo);
    renderTodos();
}

function setFilter(mode) {
    filter = mode;
    filterButtons.forEach(btn => btn.classList.remove('active'));
    
    if(event) {
        event.target.classList.add('active');
    }

    renderTodos();
}

function renderTodos() {
    todoList.innerHTML = "";

    const filteredTodos = todos.filter(todo => {
        if (filter === 'notAchieved') return !todo.achieved;
        if (filter === 'achieved') return todo.achieved;
        return true;
    }).filter(todo => {
        return todo.title.toLowerCase().includes(searchTerm.toLowerCase());
    });

    if (filteredTodos.length === 0) {
        todoList.innerHTML = `<p class="empty-state">No tasks here. Relax!</p>`;
        return;
    }

    filteredTodos.forEach(todo => {
        const todoItem = document.createElement('div');
        todoItem.className = `todo-card ${todo.achieved ? 'done' : ''}`;
        
        todoItem.innerHTML = `
            <div class="card-content" onclick="handleToggle(${todo.id})">
                <div class="checkbox-circle"></div>
                <span class="task-text">${todo.title}</span>
            </div>
            <button class="delete-btn" onclick="handleDelete(${todo.id})">×</button>
        `;

        todoList.appendChild(todoItem);
    });
}

addButton.addEventListener('click', handleAdd); 

input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleAdd();
});

search.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    renderTodos();
});