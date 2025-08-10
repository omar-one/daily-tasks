let input = document.querySelector(".input");
let btn = document.querySelector(".add");
let tasks = document.querySelector(".tasks");

let arrayOfTasks = [];

if (window.localStorage.getItem("tasks")) {
    getFromLocalStorge();
}
btn.addEventListener("click", e => {

    if(input.value) {
        addToArray(input.value);
        input.value = "";
        addTasksToPage(arrayOfTasks);
        saveTasksToLocalSroge(arrayOfTasks);
    }
})


function addToArray(value) {
    let task = {
        id : Date.now(),
        title : value,
        complited : false,
    }
    arrayOfTasks.push(task);
}

function addTasksToPage(arrayOfTasks) {
    tasks.innerHTML= "";
    arrayOfTasks.forEach( task => {
        let div = document.createElement("div");
        div.classList.add("task");
        div.innerHTML = task.title;
        div.setAttribute("data-id",task.id);
        div.addEventListener("click", e => {
            e.currentTarget.classList.toggle("done")
            addClassDone(e.currentTarget.getAttribute("data-id"));
        })
        if(task.complited) {
            div.classList.add("done");
        }
        tasks.appendChild(div);    
        addDeleteBtn(div);  
    });
}

function saveTasksToLocalSroge(arrayOfTasks) {

    window.localStorage.setItem("tasks",JSON.stringify(arrayOfTasks));
} 
function addDeleteBtn(div) {
    let deleteBtn = document.createElement("div");
    deleteBtn.innerHTML="Delete";
    div.appendChild(deleteBtn);
    deleteBtn.classList.add("del");
    deleteBtn.addEventListener("click" , e => {
        e.currentTarget.parentElement.remove();
        deleteTaskFromArray(e.currentTarget.parentElement.getAttribute("data-id"))
        
    })
} 
function getFromLocalStorge() {
    arrayOfTasks = JSON.parse(window.localStorage.getItem("tasks"));
    addTasksToPage(arrayOfTasks);
    
}

function deleteTaskFromArray (idTaget) {
    arrayOfTasks = arrayOfTasks.filter(task => task.id != idTaget)
    saveTasksToLocalSroge(arrayOfTasks);
}

function addClassDone(idtask) {
    arrayOfTasks.forEach(task => {
        if(task.id == idtask) {
            task.complited == false ? task.complited = true : task.complited = false;
        }
    })
    saveTasksToLocalSroge(arrayOfTasks);
    // addTasksToPage(arrayOfTasks);
}
 