const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

// Create filter section
const filterDiv = document.createElement("div");

const allBtn = document.createElement("button");
allBtn.innerText = "All";

const activeBtn = document.createElement("button");
activeBtn.innerText = "Active";

const completedBtn = document.createElement("button");
completedBtn.innerText = "Completed";

filterDiv.appendChild(allBtn);
filterDiv.appendChild(activeBtn);
filterDiv.appendChild(completedBtn);

// Place the filter buttons before the task list
list.parentNode.insertBefore(filterDiv, list);

addBtn.addEventListener("click", function () {
    const tasktext = input.value.trim();

    if (tasktext === "") {
        alert("Please Enter task first");
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = tasktext;

    let removeButton = document.createElement("button");
    removeButton.innerText = "Remove";

    let doneButton = document.createElement("button");
    doneButton.innerText = "Done";
    doneButton.style.backgroundColor = "red";
    doneButton.style.color = "white";

    li.appendChild(span);
    li.appendChild(removeButton);
    li.appendChild(doneButton);

    list.appendChild(li);

    doneButton.addEventListener("click", function () {
        span.classList.add("done");
    });

    removeButton.addEventListener("click", function () {
        li.remove();
    });

    allBtn.addEventListener("click", function () {
    // Show all tasks
});

activeBtn.addEventListener("click", function () {
    // Show only active tasks
});

completedBtn.addEventListener("click", function () {
    // Show only completed tasks
});

    input.value = "";
});