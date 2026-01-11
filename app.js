// Task Manager Application

let tasks = [];
let currentFilter = 'all';

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    loadTasksFromStorage();
    document.getElementById('addBtn').addEventListener('click', addTask);
    document.getElementById('taskInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') addTask();
    });

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.filter;
            renderTasks();
        });
    });

    renderTasks();
});

// REFACTORED: Split complex god function into focused, single-responsibility functions

// Helper function to find a task by ID
function findTaskById(taskId) {
    return tasks.find(task => task.id === taskId);
}

// Helper function to persist and refresh UI
function persistAndRefresh() {
    saveTasksToStorage();
    renderTasks();
    updateStats();
}

// Create a new task
function createTask(text, priority = 'low') {
    const trimmedText = text.trim();

    if (!trimmedText) {
        alert('Please enter a task!');
        return false;
    }

    const newTask = {
        id: Date.now(),
        text: trimmedText,
        completed: false,
        priority: priority,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    persistAndRefresh();
    return true;
}

// Delete a task by ID
function deleteTask(taskId) {
    const taskIndex = tasks.findIndex(task => task.id === taskId);

    if (taskIndex === -1) {
        console.error('Task not found');
        return false;
    }

    tasks.splice(taskIndex, 1);
    persistAndRefresh();
    return true;
}

// Toggle task completion status
function toggleTaskCompletion(taskId) {
    const task = findTaskById(taskId);

    if (!task) {
        console.error('Task not found');
        return false;
    }

    task.completed = !task.completed;
    persistAndRefresh();
    return true;
}

// Get filtered tasks based on status
function getFilteredTasks(filter) {
    const filterMap = {
        all: () => tasks,
        active: () => tasks.filter(task => !task.completed),
        completed: () => tasks.filter(task => task.completed)
    };

    return (filterMap[filter] || filterMap.all)();
}

// Calculate task statistics
function getTaskStats() {
    return tasks.reduce((stats, task) => {
        stats.total++;
        stats[task.completed ? 'completed' : 'active']++;
        stats[`${task.priority}Priority`]++;
        return stats;
    }, {
        total: 0,
        completed: 0,
        active: 0,
        highPriority: 0,
        mediumPriority: 0,
        lowPriority: 0
    });
}

// Add a new task
function addTask() {
    const input = document.getElementById('taskInput');
    const priority = document.getElementById('prioritySelect').value;

    if (createTask(input.value, priority)) {
        input.value = '';
    }
}

// Render tasks to the DOM
function renderTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';

    const filteredTasks = getFilteredTasks(currentFilter);

    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''} ${task.priority}`;

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => toggleTaskCompletion(task.id));

        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = task.text;

        const priority = document.createElement('span');
        priority.className = `task-priority ${task.priority}`;
        priority.textContent = task.priority.toUpperCase();

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => deleteTask(task.id));

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(priority);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });

    updateStats();
}

// Update statistics
function updateStats() {
    const stats = getTaskStats();
    const statsEl = document.getElementById('stats');
    statsEl.textContent = `Total: ${stats.total} | Active: ${stats.active} | Completed: ${stats.completed}`;
}

// Save tasks to localStorage
function saveTasksToStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasksFromStorage() {
    const stored = localStorage.getItem('tasks');
    if (stored) {
        tasks = JSON.parse(stored);
    }
}
