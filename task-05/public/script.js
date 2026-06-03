const taskList =
document.getElementById('taskList');
/* FETCH TASKS*/
async function fetchTasks(){
    const response =
    await fetch('/api/tasks');
    const tasks =
    await response.json();
    displayTasks(tasks);
}
/* DISPLAY TASKS */
function displayTasks(tasks){
    taskList.innerHTML = '';
    tasks.forEach(task => {
        taskList.innerHTML += `
        <div class="task">
            <span>${task.text}</span>
            <div class="task-buttons">
                <button
                class="btn btn-warning"
                onclick="updateTask(${task.id})">
                    Edit
                </button>
                <button class="btn btn-danger" onclick="deleteTask(${task.id})">
                    Delete
                </button>
            </div>
        </div>
        `;
    });
}
/* ADD TASK */
async function addTask(){
    const input =
    document.getElementById('taskInput');
    const text = input.value;
    if(text === '') return;
    await fetch('/api/tasks',{
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify({
            text:text
        })
    });
    input.value = '';
    fetchTasks();
}
/* UPDATE TASK */
async function updateTask(id){
    const newText =
    prompt('Enter Updated Task');
    if(!newText) return;
    await fetch(`/api/tasks/${id}`,{
        method:'PUT',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify({
            text:newText
        })
    });
    fetchTasks();
}
/*  DELETE TASK */
async function deleteTask(id){
    await fetch(`/api/tasks/${id}`,{
        method:'DELETE'
    });
    fetchTasks();
}
/* Initial Load */
fetchTasks();