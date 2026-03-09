let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(){
let list = document.getElementById("taskList");
list.innerHTML="";

tasks.forEach((task,index)=>{

let li = document.createElement("li");

li.innerHTML = `
<input type="checkbox" ${task.completed ? "checked":""}
onclick="toggleTask(${index})">

<div class="task-info ${task.completed ? "completed":""}">
<span>${task.text}</span>
<small>⏰ ${task.time}</small>
</div>

<span class="delete" onclick="deleteTask(${index})">❌</span>
`;

list.appendChild(li);

});
}

function addTask(){

let text = document.getElementById("taskInput").value;
let time = document.getElementById("timeInput").value;

if(text === "") return;

tasks.push({
text:text,
time:time,
completed:false
});

saveTasks();
renderTasks();

document.getElementById("taskInput").value="";
document.getElementById("timeInput").value="";
}

function deleteTask(index){
tasks.splice(index,1);
saveTasks();
renderTasks();
}

function toggleTask(index){
tasks[index].completed = !tasks[index].completed;
saveTasks();
renderTasks();
}

renderTasks();