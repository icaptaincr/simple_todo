let completedCount = 0;

// Fetch Todo Data

function getTodos(){


fetch("https://jsonplaceholder.typicode.com/todos")


.then(response => response.json())


.then(data => {
     displayTodos(data.slice(0,10));
});

}

// Display Todos

function displayTodos(todos){

let todoList=document.getElementById("todoList");

todos.forEach(todo=>{

    todoList.innerHTML += `

    <div class="col-md-6 mb-3">

    <div class="card todo-card p-3">

    <h5>${todo.title}</h5>


<div>

<input type="checkbox" onclick="completeTask(this)">Mark Completed

</div>


</div>


</div>


`;
});
}

// Promise validation for 5 completed tasks

function checkCompletedTasks(){


return new Promise((resolve,reject)=>{
    if(completedCount===5)
{
    resolve(
"Congrats. 5 Tasks have been Successfully Completed"
);
}
});

}

function completeTask(checkbox){

if(checkbox.checked)
{
    completedCount++;
    checkCompletedTasks()
    .then(message=>{
    alert(message);
});
}
}
// Logout
function logout(){
window.location.href="index.html";
}

// Load todos
getTodos();