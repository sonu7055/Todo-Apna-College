// Apna College Todo App
let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");

//Reusable function banaya
function addTask() {
    if (inp.value.trim() === "") return;

    let item = document.createElement("li");
    item.innerText = inp.value;

    let delBtn = document.createElement("button");
    delBtn.innerText = "delete";
    delBtn.classList.add("delete");

    item.appendChild(delBtn);
    ul.appendChild(item);

    inp.value = "";
}

// Button click se task add
btn.addEventListener("click", function () {
    addTask();
});

//ENTER key press se bhi task add
inp.addEventListener("keypress", function (event) {
    if (event.key === "Enter") { 
        addTask();
    }
});

// Delete functionality
ul.addEventListener("click", function (event) {
    if (event.target.nodeName == "BUTTON") {
        let listItem = event.target.parentElement;
        listItem.remove();
        console.log("delete");
    }
});