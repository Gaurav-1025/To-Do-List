let inputTask = document.querySelector(".search-input"); /*Seach Field*/
let btn = document.querySelector(".search-button"); /*Button*/
let tasks = document.querySelector(".tasks"); /*List*/
let count = document.querySelector(".counter");
let totalCount = document.querySelector("#total-count");
let completedCount = document.querySelector("#completed-count");
let taskList = [];


function addTask() {

  if (inputTask.value == "") {
    alert("Please Enter Task!");
  } 
  else {
    let taskValue ={
      task : inputTask.value,
      completed : false
    };
    taskList.push(taskValue);
    inputTask.value = '';
    console.log(taskList);
    localStorage.setItem("tasks", JSON.stringify(taskList));
    displayTask(taskValue);
  }
}

function counter() {
  let allTasks = document.querySelectorAll("li");
  let completedTasks = tasks.querySelectorAll("input[type='checkbox']:checked");
  totalCount.textContent = allTasks.length;
  completedCount.textContent = completedTasks.length;
}

function loadTasks() {
  let storedtask = JSON.parse(localStorage.getItem("tasks")) || [];
  taskList = storedtask; //As it empties the list we store the value.
  storedtask.forEach(tasks => {
    displayTask(tasks);
  });
}

function displayTask(taskvalue) {
  let li = document.createElement("li");

  let checks = document.createElement("input");
  checks.type = "checkbox";

  let label = document.createElement("label");

  label.appendChild(checks);
  label.appendChild(document.createTextNode(taskvalue.task));
  checks.checked = taskvalue.completed;
  li.appendChild(label);
  
  counter();

  checks.addEventListener("change", () => {
    taskvalue.completed = checks.checked;
    label.classList.toggle("completed",checks.checked);
    localStorage.setItem("tasks",JSON.stringify(taskList));
    counter();
  });

  let delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  
  delBtn.classList.add("delete-btn");
  li.appendChild(delBtn);
  
  tasks.querySelector("ul").appendChild(li);

  delBtn.addEventListener("click", () => {
    li.remove(); 
    taskList.splice(taskList.indexOf(taskvalue),1);
    localStorage.setItem("tasks",JSON.stringify(taskList));
    counter();
  });
}

btn.addEventListener("click", addTask);
loadTasks();
