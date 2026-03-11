let taskInput = document.querySelector("#task_input");
let addBtn = document.querySelector(".addBtn");
let ul = document.querySelector('ul');
let filterBtn = document.querySelectorAll('.filter_button');
let select = document.querySelector("select");
// let priority = document.querySelector("#priority_options");
// let filters = document.querySelector(".filter_container");

let currentFilter = "all";

function applyFilter() {
  const allItems = ul.querySelectorAll("li");

  allItems.forEach((li) => {
    const div = li.querySelector("div");
    const isCompleted = div.dataset.completed === "true";
    const priority = div.dataset.priority;
    let show = false;

    if (currentFilter === "all") show = true;
    else if (currentFilter === "uncompleted") show = !isCompleted;
    else if (currentFilter === "completed") show = isCompleted;
    else show = priority === currentFilter;

    li.style.display = show ? "block" : "none";
  });
}

addBtn.addEventListener('click', function(){
    let task = taskInput.value.trim();

    if(taskInput.value === ""){
        alert("Please enter the task to add!!");
        return;
    }

    let selectedPriority = select.value;


    let li = document.createElement('li');
    let innerDiv = document.createElement('div');
    li.append(innerDiv);

    let checkbox = document.createElement('input');
    checkbox.type = "checkbox";
    innerDiv.append(checkbox);

    let span = document.createElement('span');
    span.textContent = task;
    innerDiv.append(span);

    let priority_task = document.createElement('span');
    priority_task.innerText = selectedPriority;
    innerDiv.append(priority_task);

    innerDiv.dataset.priority = selectedPriority;
    innerDiv.dataset.completed = false;

    let delBtn = document.createElement('button');
    delBtn.innerText = "Delete";
    innerDiv.append(delBtn);
    ul.append(li);

    taskInput.value = "";

    if (selectedPriority === "basic") {
        priority_task.style.backgroundColor = "rgba(30, 89, 228, 0.48)";
    }
    else if(selectedPriority === "medium"){
        priority_task.style.backgroundColor = "rgb(216, 170, 84)";
    }
    else{
        priority_task.style.backgroundColor = "rgba(209, 75, 75, 0.62)";
    }

    delBtn.addEventListener('click', function(){
        li.remove();
        applyFilter();
    })

    checkbox.addEventListener('change', function(){
        if(checkbox.checked === true){
            span.style.textDecoration = 'line-through';
            span.style.color = "rgb(145, 145, 145)";
            innerDiv.dataset.completed = true;
        }
        else{
            span.style.textDecoration = 'none';
            span.style.color = "white";
            innerDiv.dataset.completed = false;
        }
        applyFilter();
    })

    innerDiv.classList.add("div_style");
    checkbox.classList.add("checkbox");
    span.classList.add("span_style");
    delBtn.classList.add("delBtn_style");
    priority_task.classList.add("selectedPriority");

    applyFilter();

});


taskInput.addEventListener('keydown', function(event){
    if(event.key === "Enter"){
        addBtn.click();
    }
});

for(let btn of filterBtn){
    btn.addEventListener('click', function(){
        for (let b of filterBtn) {
          b.classList.remove("active");
        }
        this.classList.add("active");

        if (this.classList.contains("all")) currentFilter = "all";
        else if (this.classList.contains("uncompleted"))
          currentFilter = "uncompleted";
        else if (this.classList.contains("completed"))
          currentFilter = "completed";
        else if (this.classList.contains("high")) currentFilter = "high";
        else if (this.classList.contains("medium")) currentFilter = "medium";
        else if (this.classList.contains("basic")) currentFilter = "basic";

        applyFilter();
    });
};