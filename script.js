let input = document.querySelector("#input")
let addBtn = document.querySelector("#addBtn")
let taskList = document.querySelector("#list")

let tasks = [];
addBtn.onclick = () => {
    if (input.value === "") {
        alert("Enter the task")

    } else {
        let tasks = input.value;
        let li = document.createElement("li");
        li.innerText = tasks;


        let deleteBtn = document.createElement("button")
        deleteBtn.classList.add("deleteBtn")
        deleteBtn.innerText = "DELETE"
        deleteBtn.onclick = () => {
            li.remove()

        }

        li.onclick = () => {

            li.classList.toggle("completed")
        }
        taskList.appendChild(li)
        li.appendChild(deleteBtn)
        input.value = "";



    }




}

