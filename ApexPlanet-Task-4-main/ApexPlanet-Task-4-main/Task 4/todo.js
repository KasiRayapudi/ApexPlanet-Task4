let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks() {

    const list =
        document.getElementById("taskList");

    list.innerHTML = "";

    tasks.forEach((task, index) => {

        const li =
            document.createElement("li");

        li.innerHTML = `

            <span
                class="${task.completed ? 'completed' : ''}"
                onclick="completeTask(${index})">

                ${task.text}

            </span>

            <button
                onclick="deleteTask(${index})">

                Delete

            </button>

        `;

        list.appendChild(li);

    });
}


function addTask() {

    const input =
        document.getElementById("taskInput");

    const text =
        input.value.trim();

    if (text === "") {

        alert("Please enter a task");

        return;
    }

    tasks.push({

        text: text,

        completed: false

    });

    saveTasks();

    input.value = "";

    displayTasks();
}


function completeTask(index) {

    tasks[index].completed =
        !tasks[index].completed;

    saveTasks();

    displayTasks();
}


function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();

    displayTasks();
}


function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}


displayTasks();