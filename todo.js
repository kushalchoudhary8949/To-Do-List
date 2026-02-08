// creating empty array
let Task=[];
// second empty array for collecting compeleted task
let CompletedTask=[]
// showing function
function show(){
 let html="";
    for(let i=0;i<Task.length;i++){
        html+="<li>"
        + Task[i]+" "
        +"<button onclick='removeTask(" + i + ")'>❌</button>"
        +"<button onclick='saveInBox(" + i + ")'> ✔</button>"
        +"</li>";
    }
    document.getElementById("list").innerHTML=html;
    }
 // adiing function
  function addTask(){
  let textInput=document.getElementById("task");
    let text=textInput.value;
   if(text==""){
    return;
   }
   Task.push(text);
textInput.value="";
saveTasks();
show();
}
document.getElementById("btn1").addEventListener("click", addTask);
function clearAll(){
    Task=[];
    saveTasks();
    show();
}
btn2=document.getElementById("btn2");
btn2.addEventListener("click",clearAll);
// remove task
function removeTask(i){
    Task.splice(i,1);
    saveTasks();
    show();
     
}
// Function to Save tasks
function saveTasks() {
 localStorage.setItem("CompletedTask", JSON.stringify(CompletedTask));

  localStorage.setItem("Task", JSON.stringify(Task));
}

// Function to Load tasks
function loadTasks() {
  let saved = localStorage.getItem("Task");
  if (saved !== null) {
    Task = JSON.parse(saved);
  }
  let savedCompleted = localStorage.getItem("CompletedTask");
if(savedCompleted !== null){
    CompletedTask = JSON.parse(savedCompleted);
}

}
function saveInBox(i){
CompletedTask.push(Task[i]);
  Task.splice(i,1);
  saveTasks();
  show();
}
let btn3=document.getElementById("complete");
btn3.addEventListener("click",showCompleted )

// function of dom manipulation of data div1
function showCompleted(){
  
    let html = "<h2>Completed Tasks</h2><ul>";

    for(let i = 0; i < CompletedTask.length; i++){
        html += "<li>✔ " 
        + CompletedTask[i]
        +"<button onclick='removeCompleted(" + i + ")'>❌</button>"
        + "</li>";
    }

    html += "</ul>";

    document.getElementById("div2").innerHTML = html;
}
function removeCompleted(i){
  CompletedTask.splice(i,1)
  saveTasks();
 showCompleted();
}


// Load and display tasks when page loads 
loadTasks();
show();