async function register(){
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const response = await fetch('/register',{
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify({
            username,
            email,
            password
        })
    });
    const data = await response.json();
    alert(data.message);
}
async function login(){
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const response = await fetch('/login',{
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify({
            email,
            password
        })
    });
    const data = await response.json();
    if(data.token){
        localStorage.setItem(
            'token',
            data.token
        );
        window.location =
        'dashboard.html';
    }else{
        alert(data.message);
    }
}
async function fetchTasks(){
    const token = localStorage.getItem('token');
    const response = await fetch('/tasks',{
        headers:{
            Authorization:token
        }
    });
    const tasks = await response.json();
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    tasks.forEach(task=>{
        taskList.innerHTML += `
        <div class="task">
            <span>${task.text}</span>
            <button
            onclick="deleteTask('${task._id}')"
            class="btn btn-danger btn-sm">
                Delete
            </button>
        </div>
        `;
    });
}
async function addTask(){
    const token = localStorage.getItem('token');
    const text = document.getElementById('taskInput').value;
    await fetch('/tasks',{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
            Authorization:token
        },
        body:JSON.stringify({
            text
        })
    });
    fetchTasks();
}
async function deleteTask(id){
    const token =
    localStorage.getItem('token');
    await fetch(`/tasks/${id}`,{
        method:'DELETE',
        headers:{
            Authorization:token
        }
    });
    fetchTasks();
}
/* Auto Load Tasks */
if(window.location.pathname
.includes('dashboard.html')){
    fetchTasks();
}