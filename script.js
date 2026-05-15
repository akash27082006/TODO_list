// Array to store tasks
let tasks = [];

// Task ID counter
let taskId = 1;

// Add Task
function addTask() {

    const taskInput = document.getElementById("taskInput");
    const errorMessage = document.getElementById("errorMessage");

    const taskName = taskInput.value.trim();

    // Validation
    if (taskName === "") {
        errorMessage.innerText = "Task cannot be empty!";
        return;
    }

    errorMessage.innerText = "";

    // Create task object
    const task = {
        id: taskId++,
        name: taskName,
        completed: false
    };

    // Add task to array
    tasks.push(task);

    // Clear input
    taskInput.value = "";

    // Refresh UI
    displayTasks(tasks);
}

// Display Tasks
function displayTasks(taskArray) {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    if (taskArray.length === 0) {
        taskList.innerHTML = `
            <li class="list-group-item text-center">
                No tasks found
            </li>
        `;
        return;
    }

    taskArray.forEach(task => {

        const li = document.createElement("li");

        li.className = "list-group-item";

        li.innerHTML = `
            <span class="task-text ${task.completed ? 'completed' : ''}">
                ${task.name}
            </span>

            <div class="task-actions">

                <button
                    class="btn btn-success btn-sm"
                    onclick="toggleTask(${task.id})"
                >
                    ${task.completed ? 'Undo' : 'Complete'}
                </button>

                <button
                    class="btn btn-warning btn-sm"
                    onclick="editTask(${task.id})"
                >
                    Edit
                </button>

                <button
                    class="btn btn-danger btn-sm"
                    onclick="deleteTask(${task.id})"
                >
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);
    });
}

// Toggle Complete/Pending
function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;
    });

    displayTasks(tasks);
}

// Edit Task
function editTask(id) {

    const newTaskName = prompt("Edit your task:");

    if (newTaskName === null || newTaskName.trim() === "") {
        alert("Task cannot be empty!");
        return;
    }

    tasks = tasks.map(task => {

        if (task.id === id) {
            task.name = newTaskName.trim();
        }

        return task;
    });

    displayTasks(tasks);
}

// Delete Task
function deleteTask(id) {

    const confirmDelete = confirm("Are you sure you want to delete this task?");

    if (!confirmDelete) {
        return;
    }

    tasks = tasks.filter(task => task.id !== id);

    displayTasks(tasks);
}

// Filter Tasks
function filterTasks(status) {

    if (status === "all") {
        displayTasks(tasks);
    }

    else if (status === "completed") {

        const completedTasks = tasks.filter(task => task.completed);

        displayTasks(completedTasks);
    }

    else if (status === "pending") {

        const pendingTasks = tasks.filter(task => !task.completed);

        displayTasks(pendingTasks);
    }
}

// Search Task
function searchTask() {

    const searchValue = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    const filteredTasks = tasks.filter(task =>
        task.name.toLowerCase().includes(searchValue)
    );

    displayTasks(filteredTasks);
}

// Initial display
displayTasks(tasks);