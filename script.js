let tasks = JSON.parse(localStorage.getItem('tasks')) || []

const COMPLETED = 'Completed'
const IN_PROGRESS = 'In Progress'

function addTask(){
    let titleEl =  document.getElementById('task-title')
    let descriptionEl = document.getElementById('task-desc')
    if(titleEl && titleEl.value === ''){
        alert('Title is Required')
        return;
    }
    let task = {
        title: titleEl.value, 
        description: descriptionEl.value,
        status: IN_PROGRESS
    }
    tasks.push(task);
    titleEl.value = ''
    descriptionEl.value = ''
    localStorage.setItem('tasks', JSON.stringify(tasks))
    renderTasks()
}

function renderTasks(){
    let tbody = document.getElementById('task-table-body')
    tbody.innerHTML = ''
    tasks.forEach((task, index) => {
        let row = document.createElement('tr')

        let titleCell = document.createElement('td')
        titleCell.textContent = task.title
        row.appendChild(titleCell)

        let descriptionCell = document.createElement('td')
        descriptionCell.textContent = task.description
        row.appendChild(descriptionCell)

        let statusCell = document.createElement('td')
        let statusBtn = document.createElement('button')
        statusBtn.classList.add("btn")
        statusBtn.classList.add(task.status === COMPLETED ? 'btn-success' : 'btn-warning')
        statusBtn.textContent = task.status
        statusBtn.onclick = () => toggleStatus(index)
        statusCell.appendChild(statusBtn)
        row.appendChild(statusCell)

        let actionCell = document.createElement('td')
        let actionBtn = document.createElement('button')
        actionBtn.textContent = 'Delete'
        actionBtn.classList.add("btn")
        actionBtn.classList.add("btn-danger")
        actionBtn.onclick = () => deleteTask(index)
        actionCell.appendChild(actionBtn)
        row.appendChild(actionCell)

        tbody.appendChild(row)
     })
}

function deleteTask(id){
    tasks.splice(id, 1)
    localStorage.setItem('tasks', JSON.stringify(tasks))
    renderTasks();
}

function toggleStatus(id){
    tasks[id].status = tasks[id].status === COMPLETED ? IN_PROGRESS : COMPLETED
    localStorage.setItem('tasks', JSON.stringify(tasks))
    renderTasks()
}

renderTasks()
