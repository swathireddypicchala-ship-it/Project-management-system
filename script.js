function addTask() {
  let taskText = document.getElementById("taskInput").value;
  let deadline = document.getElementById("deadline").value;

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  let task = document.createElement("div");
  task.className = "task";

  task.innerHTML = `
    <p><strong>${taskText}</strong></p>
    <p>Deadline: ${deadline}</p>
    <button onclick="moveTask(this, 'inprogress')">Start</button>
    <button onclick="moveTask(this, 'done')">Done</button>
    <button onclick="deleteTask(this)">Delete</button>
  `;

  document.getElementById("todo").appendChild(task);

  document.getElementById("taskInput").value = "";
  document.getElementById("deadline").value = "";
}

function moveTask(button, status) {
  let task = button.parentElement;
  document.getElementById(status).appendChild(task);
}

function deleteTask(button) {
  let task = button.parentElement;
  task.remove();
}