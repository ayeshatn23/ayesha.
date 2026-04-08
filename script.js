// Initial Data (can come from JSON)
let activities = JSON.parse(localStorage.getItem("activities")) || [
    { id: 1, name: "Learn HTML   ", completed: false },
    { id: 2, name: "Practice CSS   ", completed: false },
    { id: 3, name: "Build JS Project ", completed: false },
    { id: 4, name: "Debug Code   ", completed: false }
];

let currentFilter = "all";

// Render Tasks
function renderTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    let filtered = activities.filter(task => {
        if (currentFilter === "completed") return task.completed;
        if (currentFilter === "pending") return !task.completed;
        return true;
    });

    filtered.forEach(task => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";

        li.innerHTML = `
            <span>${task.name}</span>
            <button onclick="toggleTask(${task.id})">
                ${task.completed ? "Undo" : "Complete"}
            </button>
        `;

        list.appendChild(li);
    });

    updateProgress();
}

// Toggle Status
function toggleTask(id) {
    activities = activities.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );

    saveData();
    renderTasks();
}

// Update Progress
function updateProgress() {
    const completed = activities.filter(t => t.completed).length;
    const total = activities.length;

    document.getElementById("progressText").innerText =
        `${completed} out of ${total} completed`;

    let percent = total === 0 ? 0 : (completed / total) * 100;
    document.getElementById("progressFill").style.width = percent + "%";

    // Edge case: all completed
    if (completed === total && total !== 0) {
        document.getElementById("progressText").innerText += " 🎉";
    }
}

// Filter
function filterTasks(type) {
    currentFilter = type;
    renderTasks();
}

// Save to LocalStorage
function saveData() {
    localStorage.setItem("activities", JSON.stringify(activities));
}

// Initial Load
renderTasks();