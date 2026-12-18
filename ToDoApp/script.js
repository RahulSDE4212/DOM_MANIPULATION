const todos = [];

const input = document.querySelector('input');

input.addEventListener("keydown", (e) => {
    if(e.key == "Enter") {
        addTodo();
    }
})


function addTodo() {
    const value = input.value.trim();

    if(value === "") return;

    todos.push({
        title: value
    });

    input.value = "";
    render();
}


function createTodoComponent(todo, index){
    const card = document.createElement("div");
    card.classList.add("todo-card");

    const text = document.createElement("p");
    text.textContent = 
        todo.title.length > 10 
            ? todo.title.slice(0, 10) + "..."
            : todo.title;
    text.classList.add("todo-text");

    const btnContainer = document.createElement("div");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit-btn");

    editBtn.addEventListener("click", () => {
        const input = document.createElement("input");
        input.value = todo.title;
        input.classList.add("edit-input");

        card.replaceChild(input, text);

        editBtn.textContent = "Save";

        editBtn.onclick = () => {
            const newValue = input.value.trim();
            newValue = newValue.length > 10 ? newValue.slice(0, 10) + "..." : newValue;

            if(newValue === "") return;

            todos[index].title = newValue;

            render();
        }

        input.addEventListener("keydown", (e) => {
            if(e.key === "Enter") {
                const newValue = input.value.trim();

                if(newValue === "") return;

                todos[index].title = newValue;
                render();
            }
        })
    })

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", () => {
        deleteTodo(index);
    })

    btnContainer.appendChild(editBtn);
    btnContainer.appendChild(deleteBtn);

    card.appendChild(text);
    card.appendChild(btnContainer);

    return card;
}

function render() {
    const list = document.getElementById("list");
    const counter = document.getElementById("counter");

    counter.textContent = `Total tasks : ${todos.length}`;

    list.innerHTML = "";

    todos.forEach((todo, index) => {
        const element = createTodoComponent(todo, index);
        list.appendChild(element);
    })
}



function deleteTodo(index) {
    todos.splice(index, 1);
    render();
}

function editTodo(index){
    const newTitle = prompt(
        "Edit your task:",
        todos[index].title
    );

    if(newTitle === null) return;

    if(newTitle.trim() === ""){
        return;
    }

    todos[index].title = newTitle.trim();

    render();
}