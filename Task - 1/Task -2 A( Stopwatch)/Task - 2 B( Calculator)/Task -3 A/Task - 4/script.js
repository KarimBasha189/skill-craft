function addTask(){

const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");

if(taskInput.value === ""){
alert("Please enter a task");
return;
}

const li = document.createElement("li");
li.className = "task-item";

li.innerHTML = `
<div>
<strong>${taskInput.value}</strong><br>
<small>${taskDate.value}</small>
</div>

<div class="actions">
<button onclick="completeTask(this)">✔</button>
<button onclick="editTask(this)">✏</button>
<button onclick="deleteTask(this)">🗑</button>
</div>
`;

taskList.appendChild(li);

taskInput.value = "";
taskDate.value = "";
}

function completeTask(btn){
btn.parentElement.parentElement.classList.toggle("completed");
}

function editTask(btn){

const taskText =
btn.parentElement.parentElement.querySelector("strong");

const newTask =
prompt("Edit Task", taskText.innerText);

if(newTask){
taskText.innerText = newTask;
}
}

function deleteTask(btn){
btn.parentElement.parentElement.remove();
}