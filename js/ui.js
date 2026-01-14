const taskList = document.getElementById("taskList");
const log = document.getElementById("log");

function addLog(message) {
  const li = document.createElement("li");
  li.textContent = message;
  log.appendChild(li);
}

function renderTask(task) {
  const li = document.createElement("li");
  li.className = "task";

  li.innerHTML = `
    <div class="task-header">
      <strong>${task.name}</strong>
      <span class="badge ${task.status}">${task.status}</span>
    </div>
    <div class="progress">
      <span style="width:${task.progress}%"></span>
    </div>
    ${task.status === "running"
      ? `<button data-action="cancel">Cancel</button>`
      : task.status === "failed"
      ? `<button data-action="retry">Retry</button>`
      : ""}
  `;

  li.querySelectorAll("button").forEach(btn => {
    btn.onclick = () => task.onAction(btn.dataset.action);
  });

  taskList.appendChild(li);
}
