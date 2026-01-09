
let tasks = [];
let filterStatus = "all"; // filter default
let filterDate = ""; // filter by date
let filterCategory = ""; // filter by category
let filterPriority = ""; // filter by priority

// Load tasks from localStorage on page load
function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
        renderTasks();
    }
}

// Save ke local storage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

const addBtn = document.getElementById('addBtn');
const popupAdd = document.getElementById('popupAdd');
const closeBtn = document.getElementById('closeBtn');
const saveBtn = document.getElementById('saveBtn');
const taskListElement = document.getElementById('taskList');

// render tasks
function renderTasks() {
    taskListElement.innerHTML = "";

    // Filter tasks based on status, date, category, and priority
    let filteredTasks = tasks;
    
    // Status filter
    if (filterStatus === "toDo") {
        filteredTasks = filteredTasks.filter(task => !task.completed);
    } else if (filterStatus === "done") {
        filteredTasks = filteredTasks.filter(task => task.completed);
    }
    
    // Date filter
    if (filterDate !== "") {
        filteredTasks = filteredTasks.filter(task => task.date === filterDate);
    }
    
    // Category filter
    if (filterCategory !== "") {
        filteredTasks = filteredTasks.filter(task => task.category === filterCategory);
    }
    
    // Priority filter
    if (filterPriority !== "") {
        filteredTasks = filteredTasks.filter(task => task.priority === filterPriority);
    }

    filteredTasks.forEach((task) => {

        const cardHTML = `
            <div class="bg-[#F8DCD9] p-4 rounded-[10px] flex justify-between mb-4">
                <div class="flex flex-col flex-1">
                    <div class="flex items-center gap-2">
                        <input type="checkbox" class="flex shrink-0 w-5 h-5 cursor-pointer" ${task.completed ? 'checked' : ''} onchange="toggleTask(${task.id})">
                        <h3 class="font-bold text-[16px] text-[#292929] ${task.completed ? 'line-through text-gray-400' : ''}">${task.name}</h3>
                        <span class="text-xs bg-[#3E8340] px-2 py-1 rounded text-[#F7EFDA] font-bold">#${task.category}</span>
                    </div>
                    
                    <p class="text-[#292929] text-sm">${task.desc}</p>
                    <div class="flex gap-2 mt-2">
                       
                    </div>
                </div>
                <button onclick="deleteTask(${task.id})" class="text-red-400 hover:text-red-600 cursor-pointer ml-4">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;
        taskListElement.innerHTML += cardHTML;
    });
}

// save data
if (saveBtn) {
    saveBtn.addEventListener('click', () => {
        const nameVal = document.getElementById('taskName').value.trim();
        const descVal = document.getElementById('taskDesc').value.trim();
        const dateVal = document.getElementById('taskDueDate').value;
        const priorityVal = document.querySelector('select[id="selectedPriority"]').value;
        const categoryVal = document.querySelector('select[id="selectedCategory"]').value;

        // Validation
        if (nameVal === "") {
            alert("Task Name tidak boleh kosong!");
            return;
        }
        
        if (dateVal === "") {
            alert("Due Date tidak boleh kosong!");
            return;
        }
        
        if (priorityVal === "") {
            alert("Priority harus dipilih!");
            return;
        }
        
        if (categoryVal === "") {
            alert("Category harus dipilih!");
            return;
        }

        const newTask = {
            id: Date.now(),
            name: nameVal,
            desc: descVal,
            date: dateVal,
            priority: priorityVal,
            category: categoryVal,
            status: "toDo"
        };

        tasks.push(newTask);
        saveTasks();
        renderTasks();

        // clear form spy pas dibuka kosong lg
        document.getElementById('taskName').value = "";
        document.getElementById('taskDesc').value = "";
        document.getElementById('taskDueDate').value = "";
        
        popupAdd.classList.add('hidden');
    });
}

// hapus
window.deleteTask = function(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

// checkbox toggle
window.toggleTask = function(id) {
    const task = tasks.find(task => task.id === id);
    if (task) {
        task.completed = !task.completed;
        task.status = task.completed ? "done" : "toDo";
        saveTasks();
        renderTasks();
    }
}

// munculkan popup
if (addBtn && popupAdd) {
    addBtn.addEventListener('click', () => {
        popupAdd.classList.remove('hidden');
    });
}

if (closeBtn && popupAdd) {
    closeBtn.addEventListener('click', () => {
        popupAdd.classList.add('hidden');
    });
}

if (popupAdd) {
    popupAdd.addEventListener('click', (e) => {
        if (e.target === popupAdd) popupAdd.classList.add('hidden');
    });
}

// filter button
const allBtn = document.getElementById('all');
const toDoBtn = document.getElementById('toDo');
const doneBtn = document.getElementById('done');

// styling active button
function updateActiveButton(activeBtn) {
   
    if (allBtn) {
        allBtn.classList.remove('bg-[#E5968D]');
        allBtn.classList.add('bg-[#EFACA4]');
    }
    if (toDoBtn) {
        toDoBtn.classList.remove('bg-[#4A9FD8]');
        toDoBtn.classList.add('bg-[#BEE6F6]');
    }
    if (doneBtn) {
        doneBtn.classList.remove('bg-[#8BC34A]');
        doneBtn.classList.add('bg-[#BADD7F]');
    }
    
   
    if (activeBtn === allBtn) {
        allBtn.classList.remove('bg-[#EFACA4]');
        allBtn.classList.add('bg-[#E5968D]');
    } else if (activeBtn === toDoBtn) {
        toDoBtn.classList.remove('bg-[#BEE6F6]');
        toDoBtn.classList.add('bg-[#4A9FD8]');
    } else if (activeBtn === doneBtn) {
        doneBtn.classList.remove('bg-[#BADD7F]');
        doneBtn.classList.add('bg-[#8BC34A]');
    }
}

loadTasks();


if (allBtn) {
    updateActiveButton(allBtn);
}

if (allBtn) {
    allBtn.addEventListener('click', () => {
        filterStatus = "all";
        updateActiveButton(allBtn);
        renderTasks();
    });
}

if (toDoBtn) {
    toDoBtn.addEventListener('click', () => {
        filterStatus = "toDo";
        updateActiveButton(toDoBtn);
        renderTasks();
    });
}

if (doneBtn) {
    doneBtn.addEventListener('click', () => {
        filterStatus = "done";
        updateActiveButton(doneBtn);
        renderTasks();
    });
}

// filter lain lain
const dueDate = document.getElementById('dueDate');
const prioritySelect = document.getElementById('priority');
const categorySelect = document.getElementById('category');

if (dueDate) {
    dueDate.addEventListener('change', () => {
        filterDate = dueDate.value;
        renderTasks();
    });
}

if (prioritySelect) {
    prioritySelect.addEventListener('change', () => {
        filterPriority = prioritySelect.value;
        renderTasks();
    });
}

if (categorySelect) {
    categorySelect.addEventListener('change', () => {
        filterCategory = categorySelect.value;
        renderTasks();
    });
}