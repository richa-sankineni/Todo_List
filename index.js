// Get the container where all todo items will be displayed
let todoItemsContainer = document.getElementById("todoItemsContainer");

// Get the "Add Todo" button
let addTodoButton = document.getElementById("addTodoButton");

// Get the "Save Todo" button
let saveTodoButton = document.getElementById("saveTodoButton");


// Function to get todo list from localStorage
function getTodoListFromLocalStorage() {

    // Get todo list from localStorage (stored as string)
    let stringifiedTodoList = localStorage.getItem("todoList");

    // Convert string into JavaScript object/array
    let parsedTodoList = JSON.parse(stringifiedTodoList);

    // If no data is found, return empty array
    if (parsedTodoList === null) {
        return [];
    }
    // Otherwise return saved todo list
    else {
        return parsedTodoList;
    }
}


// Store todo list fetched from localStorage
let todoList = getTodoListFromLocalStorage();

// Count number of todos (used for unique IDs)
let todosCount = todoList.length;


// Save button click event
saveTodoButton.onclick = function() {

    // Convert todoList to string and save in localStorage
    localStorage.setItem("todoList", JSON.stringify(todoList));
};


// Function to handle checkbox status change
function onTodoStatusChange(checkboxId, labelId, todoId) {

    // Get checkbox element
    let checkboxElement = document.getElementById(checkboxId);

    // Get label element
    let labelElement = document.getElementById(labelId);

    // Toggle "checked" class (strike-through effect)
    labelElement.classList.toggle("checked");

    // Find index of the clicked todo in todoList array
    let todoObjectIndex = todoList.findIndex(function(eachTodo) {

        // Create todo ID for comparison
        let eachTodoId = "todo" + eachTodo.uniqueNo;

        // Return true if IDs match
        if (eachTodoId === todoId) {
            return true;
        } else {
            return false;
        }
    });

    // Get the todo object using index
    let todoObject = todoList[todoObjectIndex];

    // Toggle isChecked value
    if (todoObject.isChecked === true) {
        todoObject.isChecked = false;
    } else {
        todoObject.isChecked = true;
    }
}


// Function to delete a todo
function onDeleteTodo(todoId) {

    // Get todo element from DOM
    let todoElement = document.getElementById(todoId);

    // Remove todo element from UI
    todoItemsContainer.removeChild(todoElement);

    // Find index of todo in todoList array
    let deleteElementIndex = todoList.findIndex(function(eachTodo) {

        let eachTodoId = "todo" + eachTodo.uniqueNo;

        if (eachTodoId === todoId) {
            return true;
        } else {
            return false;
        }
    });

    // Remove todo from array
    todoList.splice(deleteElementIndex, 1);
}


// Function to create and display a todo item
function createAndAppendTodo(todo) {

    // Create unique IDs for todo, checkbox and label
    let todoId = "todo" + todo.uniqueNo;
    let checkboxId = "checkbox" + todo.uniqueNo;
    let labelId = "label" + todo.uniqueNo;

    // Create list item
    let todoElement = document.createElement("li");
    todoElement.classList.add("todo-item-container", "d-flex", "flex-row");
    todoElement.id = todoId;

    // Append list item to container
    todoItemsContainer.appendChild(todoElement);

    // Create checkbox input
    let inputElement = document.createElement("input");
    inputElement.type = "checkbox";
    inputElement.id = checkboxId;

    // Set checkbox checked state
    inputElement.checked = todo.isChecked;

    // Checkbox click event
    inputElement.onclick = function() {
        onTodoStatusChange(checkboxId, labelId, todoId);
    };

    inputElement.classList.add("checkbox-input");
    todoElement.appendChild(inputElement);

    // Create label container
    let labelContainer = document.createElement("div");
    labelContainer.classList.add("label-container", "d-flex", "flex-row");
    todoElement.appendChild(labelContainer);

    // Create label element
    let labelElement = document.createElement("label");
    labelElement.setAttribute("for", checkboxId);
    labelElement.id = labelId;
    labelElement.classList.add("checkbox-label");
    labelElement.textContent = todo.text;

    // Add checked class if todo is completed
    if (todo.isChecked === true) {
        labelElement.classList.add("checked");
    }

    labelContainer.appendChild(labelElement);

    // Create delete icon container
    let deleteIconContainer = document.createElement("div");
    deleteIconContainer.classList.add("delete-icon-container");
    labelContainer.appendChild(deleteIconContainer);

    // Create delete icon
    let deleteIcon = document.createElement("i");
    deleteIcon.classList.add("far", "fa-trash-alt", "delete-icon");

    // Delete icon click event
    deleteIcon.onclick = function() {
        onDeleteTodo(todoId);
    };

    deleteIconContainer.appendChild(deleteIcon);
}


// Display all saved todos when page loads
for (let todo of todoList) {
    createAndAppendTodo(todo);
}


// Function to add a new todo
function onAddTodo() {

    // Get input element
    let userInputElement = document.getElementById("todoUserInput");

    // Get input value
    let userInputValue = userInputElement.value;

    // Validation for empty input
    if (userInputValue === "") {
        alert("Enter Valid Text");
        return;
    }

    // Increase todo count
    todosCount = todosCount + 1;

    // Create new todo object
    let newTodo = {
        text: userInputValue,
        uniqueNo: todosCount,
        isChecked: false
    };

    // Add new todo to array
    todoList.push(newTodo);

    // Display new todo
    createAndAppendTodo(newTodo);

    // Clear input field
    userInputElement.value = "";
}


// Add button click event
addTodoButton.onclick = function() {
    onAddTodo();
};
