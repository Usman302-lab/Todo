console.log("Welcome to my todo app");
let todoDataList = document.getElementById("tododata-list");
let saveButton=document.getElementById("save-todo");
let todoInputBar=document.getElementById("todo-input-bar");
let getTodosButton=document.getElementById("get-todos");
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
getTodosButton.addEventListener("click",()=>{
    todos=todos.filter((todo)=>todo.status!=="Finished");
    reRendersTodos();
});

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

function editTodo(event){
    let editButtonPressed=event.target;
    let indexToEdit=Number(editButtonPressed.getAttribute("todoIdx"));
    let detailDiv=document.querySelector(`div[todoIdx="${indexToEdit}"]`);
    let input=document.querySelector(`input[todoIdx="${indexToEdit}"]`);
    detailDiv.style.display="none";
    input.type="text";
    input.value=detailDiv.textContent;
}

function saveEditedTodo(event){
    if (event.key !== "Enter") return;

    let input = event.target;
    let indexToEdit = Number(input.getAttribute("todoIdx"));
    let detailDiv = document.querySelector(`div[todoIdx="${indexToEdit}"]`);

    // update data source
    todos[indexToEdit].text = input.value;

    // update UI
    detailDiv.textContent = input.value;
    detailDiv.style.display = "block";
    input.type = "hidden";
}



function addTodo(todo,todoCount) {
  const rowDiv = document.createElement("div");
  const todoItem = document.createElement("div");
  const todoNumber = document.createElement("div");
  const todoDetail = document.createElement("div");
  let hiddenInput=document.createElement("Input");
  const todoActions = document.createElement("div");
  const todoStatus = document.createElement("div");
  let deleteButton = document.createElement("button");
  let finishedButton = document.createElement("button");
  let editButton = document.createElement("button");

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
  editButton.classList.add("btn","btn-warning","edit-todo");
  hiddenInput.classList.add("form-control","todo-details")
  
  deleteButton.onclick=removeTodo;
  finishedButton.onclick=FinishTodo;
  editButton.onclick=editTodo;
  hiddenInput.type="hidden";
  hiddenInput.addEventListener("keydown", saveEditedTodo);


  todoNumber.textContent = `${todoCount}`;
  todoDetail.textContent = `${todo.text}`;
  todoStatus.textContent = `${todo.status}`;
  deleteButton.textContent = "Delete";
  finishedButton.textContent = `${todo.finishButtonText}`;
  editButton.textContent="Edit";

  deleteButton.setAttribute("todoIdx",todoCount-1);
  finishedButton.setAttribute("todoIdx",todoCount-1);
  editButton.setAttribute("todoIdx",todoCount-1);
  todoDetail.setAttribute("todoIdx",todoCount-1);
  hiddenInput.setAttribute("todoIdx",todoCount-1);

  todoActions.appendChild(deleteButton);
  todoActions.appendChild(finishedButton);
  todoActions.appendChild(editButton);

  todoItem.appendChild(todoNumber);
  todoItem.appendChild(todoDetail);
  todoItem.appendChild(hiddenInput);
  todoItem.appendChild(todoStatus);
  todoItem.appendChild(todoActions);

  rowDiv.appendChild(todoItem);
  rowDiv.appendChild(hr);

  todoDataList.appendChild(rowDiv);
}
