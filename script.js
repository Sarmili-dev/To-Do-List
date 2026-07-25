var taskList = document.getElementById("taskList");
var taskInput = document.getElementById("taskInput");
function addItem() {
    if (taskInput.value.trim() === "") {
        alert("Please enter a task.");
        return;
    }

    var listItem = document.createElement("li");

    listItem.innerHTML =
        taskInput.value +
        " <button onclick='deleteItem(event)'>Delete</button>";

    taskList.appendChild(listItem);
    taskInput.value = "";
}
taskInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        addItem();
    }

});
function deleteItem(event) {
    event.target.parentElement.remove();
}