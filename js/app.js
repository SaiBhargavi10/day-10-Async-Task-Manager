const addTaskBtn = document.getElementById("addTaskBtn");
const taskNameInput = document.getElementById("taskName");
const taskDelayInput = document.getElementById("taskDelay");
const taskResultSelect = document.getElementById("taskResult");
const executionModeSelect = document.getElementById("executionMode");

let queue = [];
let running = false;

async function executeTask(task) {
  task.status = "running";
  task.progress = 0;
  task.signal = { cancelled: false };

  task.onAction = action => {
    if (action === "cancel") {
      task.signal.cancelled = true;
      task.status = "cancelled";
      addLog(`${task.name} was cancelled`);
    }
    if (action === "retry") {
      addLog(`Retrying ${task.name}`);
      executeTask(task);
    }
  };

  render();

  try {
    addLog(`${task.name} started`);
    const result = await runAsyncTask(
      task,
      p => {
        task.progress = p;
        render();
      },
      task.signal
    );
    task.status = "success";
    addLog(result);
  } catch (err) {
    task.status = err === "Task cancelled" ? "cancelled" : "failed";
    addLog(`${task.name}: ${err}`);
  }

  render();
}

async function processQueue() {
  if (running) return;
  running = true;

  if (executionModeSelect.value === "parallel") {
    await Promise.all(queue.map(executeTask));
  } else {
    for (const task of queue) {
      await executeTask(task);
    }
  }

  running = false;
}

function render() {
  taskList.innerHTML = "";
  queue.forEach(renderTask);
}

addTaskBtn.onclick = () => {
  const task = {
    name: taskNameInput.value || "Untitled Task",
    delay: Number(taskDelayInput.value),
    shouldFail: taskResultSelect.value === "failure",
    status: "pending",
    progress: 0
  };

  queue.push(task);
  addLog(`Task "${task.name}" added to queue`);
  render();
  processQueue();
};
