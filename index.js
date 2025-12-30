console.log("Welcome to my todo app");
let todoDataList = document.getElementById("tododata-list");
let saveButton=document.getElementById("save-todo");
let todoInputBar=document.getElementById("todo-input-bar");
let todos=[];

todoInputBar.addEventListener("keyup",function toggleSaveButton() { 
    let todoText=todoInputBar.value;
    if(todoText.length===0){
        if(saveButton.classList.contains("disabled")) return;
        saveButton.classList.add("disabled");
    }
    else if(saveButton.classList.contains("disabled")){
        saveButton.classList.remove("disabled");
    }
});

saveButton.addEventListener("click",function addTextAndTodo(){
    let todoText=todoInputBar.value;
    if(todoText.length ===  0) return;
    let todo={text:todoText,status:'In Progress',finishButtonText:"Finished"};
    todos.push(todo);
    addTodo(todo,todos.length);
    todoInputBar.value="";
})

function reRendersTodos(){
    todoDataList.innerHTML="";
    todos.forEach((element,idx)=>{
        addTodo(element,idx+1);
    })
}

function removeTodo(event){
    let deleteButtonPress=event.target;
    let indexTobeRemoved=Number(deleteButtonPress.getAttribute("todoIdx"));
    todos.splice(indexTobeRemoved,1);
    reRendersTodos();
    
}

function FinishTodo(event) {
    let finishButtonPress = event.target;
    let indexTobeFinished = Number(
        finishButtonPress.getAttribute("todoIdx")
    );

    if (todos[indexTobeFinished].status === "In Progress") {
        todos[indexTobeFinished].status = "Finished";
        todos[indexTobeFinished].finishButtonText = "Undo";
    } else {
        todos[indexTobeFinished].status = "In Progress";
        todos[indexTobeFinished].finishButtonText = "Finished";
    }
    todos.sort((a,b)=>{
        if(a.status==="Finished"){
            return 1;
        }
        return -1;
    })

    reRendersTodos();
}


function addTodo(todo,todoCount) {
  const rowDiv = document.createElement("div");
  const todoItem = document.createElement("div");
  const todoNumber = document.createElement("div");
  const todoDetail = document.createElement("div");
  const todoActions = document.createElement("div");
  const todoStatus = document.createElement("div");
  let deleteButton = document.createElement("button");
  let finishedButton = document.createElement("button");
  let hr = document.createElement("hr");

  rowDiv.classList.add("row");
  todoItem.classList.add(
    "todo-item",
    "d-flex",
    "flex-row",
    "justify-content-between",
    "align-items-center"
  );
  todoNumber.classList.add("todo-no");
  todoDetail.classList.add("todo-details", "text-muted");
  todoActions.classList.add(
    "todo-actions",
    "d-flex",
    "justify-content-start",
    "gap-2"
  );
  todoStatus.classList.add("todo-status", "text-muted");
  deleteButton.classList.add("btn", "btn-danger","delete-todo");
  finishedButton.classList.add("btn", "btn-success","finish-todo");
  
  deleteButton.onclick=removeTodo;
  finishedButton.onclick=FinishTodo;


  todoNumber.textContent = `${todoCount}`;
  todoDetail.textContent = `${todo.text}`;
  todoStatus.textContent = `${todo.status}`;
  deleteButton.textContent = "Delete";
  finishedButton.textContent = `${todo.finishButtonText}`;

  deleteButton.setAttribute("todoIdx",todoCount-1);
  finishedButton.setAttribute("todoIdx",todoCount-1);

  todoActions.appendChild(deleteButton);
  todoActions.appendChild(finishedButton);

  todoItem.appendChild(todoNumber);
  todoItem.appendChild(todoDetail);
  todoItem.appendChild(todoStatus);
  todoItem.appendChild(todoActions);

  rowDiv.appendChild(todoItem);
  rowDiv.appendChild(hr);

  todoDataList.appendChild(rowDiv);
}
