# Day 10 Project – Async Task Manager

This is my Day 10 project, a high-level frontend application that simulates
asynchronous task execution to demonstrate JavaScript promises, async/await,
and proper handling of concurrent operations.

The project visually represents how asynchronous tasks run, succeed, fail,
or get cancelled, helping users clearly understand real-world async behavior.

## Features

- Create asynchronous tasks with custom delays  
- Simulate promise resolution (success) and rejection (failure)  
- Parallel and sequential task execution modes  
- Real-time progress bar for each task  
- Task states: pending, running, success, failed, cancelled  
- Retry failed tasks and cancel running tasks  
- Live execution logs explaining async flow  
- Clean, interactive, and user-friendly UI  

## Tech Stack

- HTML5  
- CSS3  
- JavaScript (ES6 with async/await)  

## Project Structure

async-task-manager-pro/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── taskEngine.js
│   ├── ui.js
│   └── app.js
└── README.md

## How to Run the Project

Method 1: Using Live Server (Recommended)

1. Open the project folder in Visual Studio Code  
2. Install the Live Server extension  
3. Right-click on index.html  
4. Select "Open with Live Server"  

Method 2: Open Directly in Browser

1. Navigate to the project folder  
2. Double-click index.html  

## What This Project Demonstrates

- Practical understanding of asynchronous JavaScript  
- Correct usage of promises and async/await  
- Handling multiple async tasks simultaneously  
- Managing task lifecycle and state transitions  
- Error handling and retry mechanisms  
- Designing interactive and educational UIs  

## Future Enhancements

- Pause and resume running tasks  
- Task concurrency limits  
- Persist tasks using localStorage  
- Export execution logs  
- Dark mode support  
