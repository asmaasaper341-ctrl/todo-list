
const form = document.querySelector("#task_form");
const taskInput = document.querySelector("#task");
const taskDateInput = document.querySelector("#due_date");
const taskSubmitBtn = document.querySelector("#add_task");
const taskList = document.querySelector("#task_list");
const completedTasksBtn = document.querySelector("#completed__tasks");
const pendingTasksBtn = document.querySelector("#pending__tasks");
let tasks = [];
let completedTasks = [];
let pendingTasks = [];


taskSubmitBtn.addEventListener(
    "click",
    function(event){
        event.preventDefault();
        console.log(taskInput.value);
        console.log(taskDateInput.value);
        if (taskInput.value === "" || taskDateInput.value === "") {
            taskInput.style.border = "2px solid red";
            taskDateInput.style.border = "2px solid red";
            taskInput.setAttribute("placeholder", "Please enter a task");
        }
         else {
        tasks.push(new Task(taskInput.value, taskDateInput.value, "Pending"));
        console.log(tasks);
        // create task item
        renderTasks();
        form.reset();
        }
    }
)
/* delete task*/
taskList.addEventListener(
    "click",
    function(event){
        console.log(event.target);
        if(event.target.classList.contains("delete_btn")){
            const taskItem = event.target.parentElement;
            console.log(taskItem);
            taskList.removeChild(taskItem);
        }      
        /* mark task as complete*/
        if(event.target.classList.contains("complete_btn")){
            const taskItem = event.target.parentElement;
            taskItem.classList.toggle("completed");
            completedTasks.push({taskStatus: "Completed"});
            console.log(completedTasks);
        }     
         if (target.classList.contains("edit_btn")) {
        const newName = prompt("Edit task name:", tasks[index].taskName);
        const newDate = prompt("Edit due date (dd-mm-yyyy):", tasks[index].taskDate);
        if (newName && newDate) {
            tasks[index].taskName = newName;
            tasks[index].taskDate = newDate;
            saveTasks();
            renderTasks(tasks);
            showFilterMessage("All Tasks");
        }
    }
});
/*Filter buttons*/
/* const All-tasks = document.querySelector("#all-tasks");
All-tasks.addEventListener(
    "click",
     function(event){
         console.log(event.target);
              }
)

 const completed = document.querySelector("#completed-tasks");
completed.addEventListener(
 "click",    
     function(event){
        console.log(event.target);  
     }    
 )

 const pending = document.querySelector("#pending-tasks");
 pending.addEventListener(
     "click",
     function(event){
         console.log(event.target);
     }
 )*/