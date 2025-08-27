const todos = [];

//get elements
const formTodo = document.getElementById("todo_form");
const whatTodo = document.getElementById("task");
const whenTodo = document.getElementById("when");
const todoPending = document.getElementById("todo_pending");
const todoDone = document.getElementById("todo_done");

function renderTodo(){
    const todosPending = todos.filter(function (todos) {
        return todos.done == false;
    });
    const todosDone = todos.filter(function (todos) {
        return todos.done == true;
    });

    // tampilkan todo
    const listTodoPending = todosPending.map(function (todolist) {
        return createTodoPending(todolist);
    })
    todoPending.innerHTML = listTodoPending.join("");
    
    const listTodoDone = todosDone.map(function (todolist) {
        return createTodoDone(todolist);
    })
    todoDone.innerHTML = listTodoDone.join("");

    function createTodoPending({id, tas, when, done}) {
        return `<li class="todo-list">
                <div>
                    <span>${task}</span>
                    <p>${when}</p>
                    <p>01-09-2025</p>
                </div>
                <i class="bi bi-check-circle-fill" title="selesai" onclick="todoFinished(${id})"></i>
            </li>`;
    }

    function createTodoDone({id, task, when, done}) {
        return `<li class="todo-list">
                <div>
                    <span>${task}</span>
                    <p>${when}</p>
                </div>
                <i class="bi bi-trash3-fill" title="hapus" onclick="todoDelete(${id})></i>
            </li>
        </ul>`
    }

    function todoFinished(todoId) {
        for (const todoItem of todos) {
            if (todoItem.id === todoId) {
                todoItem.done = true;
            }
        }

        // update data todo local storage
        const todoParsed = JSON.stringify(todos);
    localStorage.setItem("todo_data", todoParsed);

    renderTodo();
    }
}

formTodo.addEventListener("submit", function (event) {
    event.preventDefault();

    todos.push({
        id: +new Date(),
        task: whatTodo.value,
        when: whenTodo.value,
        done: false,
    });

    // update data todo local storage
    const todoParsed = JSON.stringify(todos);
    localStorage.setItem("todo_data", todoParsed);

    whatTodo.value = "";
    whenTodo.value = "";

    whatTodo.focus();

    renderTodo();
});
