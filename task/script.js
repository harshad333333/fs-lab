// Select HTML elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");


// Function to check whether task list is empty
function updateEmptyMessage() {

    if (taskList.children.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

}


// Add click event to Add Task button
addTaskBtn.addEventListener("click", addTask);


// Function to add a new task
function addTask() {

    // Get the task entered by the user
    const taskText = taskInput.value.trim();

    // Check if the input is empty
    if (taskText === "") {
        return;
    }

    // Create a new list item
    const li = document.createElement("li");

    // Add task text to the list item
    li.textContent = taskText;


    // Create Complete button
    const completeBtn = document.createElement("button");

    // Set button text
    completeBtn.textContent = "Complete";


    // Create Delete button
    const deleteBtn = document.createElement("button");

    // Set button text
    deleteBtn.textContent = "Delete";


    // Add Complete button to list item
    li.appendChild(completeBtn);

    // Add Delete button to list item
    li.appendChild(deleteBtn);


    // Add list item to task list
    taskList.appendChild(li);


    // Complete button click event
    completeBtn.addEventListener("click", function () {

        li.classList.toggle("completed");

    });


    // Delete button click event
    deleteBtn.addEventListener("click", function () {

        li.remove();

        updateEmptyMessage();

    });


    // Clear input box
    taskInput.value = "";


    // Update empty message
    updateEmptyMessage();

}