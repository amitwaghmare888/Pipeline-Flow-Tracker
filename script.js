const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const columns = document.querySelectorAll('.column');
const taskLists = document.querySelectorAll('.task-list');

let tasks = JSON.parse(localStorage.getItem('pipelineTasks')) || [];

function saveTasks() {
    localStorage.setItem('pipelineTasks', JSON.stringify(tasks));
}

function createTaskElement(task) {
    const div = document.createElement('div');
    div.classList.add('task');
    div.setAttribute('draggable', 'true');
    div.setAttribute('data-id', task.id);
    
    const textSpan = document.createElement('span');
    textSpan.textContent = task.text;
    
    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.innerHTML = '&times;';
    deleteBtn.onclick = () => {
        tasks = tasks.filter(t => t.id !== task.id);
        saveTasks();
        div.remove();
    };

    div.appendChild(textSpan);
    div.appendChild(deleteBtn);

    div.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', task.id);
        setTimeout(() => div.style.opacity = '0.5', 0);
    });

    div.addEventListener('dragend', () => {
        div.style.opacity = '1';
    });

    return div;
}

function renderTasks() {
    taskLists.forEach(list => list.innerHTML = '');
    tasks.forEach(task => {
        const column = document.getElementById(task.stage);
        if (column) {
            column.querySelector('.task-list').appendChild(createTaskElement(task));
        }
    });
}

addBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (text) {
        const newTask = {
            id: Date.now().toString(),
            text: text,
            stage: 'backlog'
        };
        tasks.push(newTask);
        saveTasks();
        renderTasks();
        taskInput.value = '';
    }
});

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addBtn.click();
});

columns.forEach(column => {
    const taskList = column.querySelector('.task-list');

    column.addEventListener('dragover', (e) => {
        e.preventDefault();
        taskList.classList.add('drag-over');
    });

    column.addEventListener('dragleave', () => {
        taskList.classList.remove('drag-over');
    });

    column.addEventListener('drop', (e) => {
        e.preventDefault();
        taskList.classList.remove('drag-over');
        
        const taskId = e.dataTransfer.getData('text/plain');
        const newStage = column.getAttribute('data-stage');
        
        const taskIndex = tasks.findIndex(t => t.id === taskId);
        if (taskIndex > -1) {
            tasks[taskIndex].stage = newStage;
            saveTasks();
            renderTasks();
        }
    });
});

renderTasks();