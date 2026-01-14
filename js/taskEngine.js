function runAsyncTask(task, onProgress, signal) {
  return new Promise((resolve, reject) => {
    let progress = 0;

    const interval = setInterval(() => {
      if (signal.cancelled) {
        clearInterval(interval);
        reject("Task cancelled");
        return;
      }

      progress += 10;
      onProgress(progress);

      if (progress >= 100) {
        clearInterval(interval);
        task.shouldFail
          ? reject("Task failed")
          : resolve("Task completed successfully");
      }
    }, (task.delay * 1000) / 10);
  });
}
