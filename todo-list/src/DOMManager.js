import MainController from "./index.js";

function DOMManager() {
    const controller = MainController()

    function toggleTodoCreationModal() {
        const todoCreationModal = document.querySelector(".createTodoModal");

        todoCreationModal.classList.toggle('hidden');
    }

    function createTodo() {
        const titleInput = document.querySelector("#title");
        const title = titleInput.value;

        const descriptionInput = document.querySelector("#description");
        const description = descriptionInput.value;

        const dueDateInput = document.querySelector("#duedate");
        const dueDate = dueDateInput.value;

        const priorityInput = document.querySelector("#priority-select");
        const priority = priorityInput.value;

        const form = document.querySelector(".createTodoModal form")

        if (form.checkValidity()) {
            controller.createTodo(title, description, dueDate, priority)
        }

    }

    function renderTodos() {
        const todos = controller.getTodos();

        const mainNode = document.querySelector(".main .content");

        mainNode.innerHTML = "";

        todos.map((todo, index) => {
            const todoNode = document.createElement("div");
            todoNode.classList.add("todo");
            todoNode.dataset.nodeId = todo.getId();

            const completionDiv = document.createElement("div");
            completionDiv.classList.add("completionDiv");
            const completedInput = document.createElement("input");
            completedInput.type = "checkbox"

            completionDiv.append(completedInput);

            const infoDiv = document.createElement("div");
            infoDiv.classList.add("infoDiv");

            const title = document.createElement("h3");
            title.textContent = todo.getTitle();

            const description = document.createElement("p");
            description.textContent = todo.getDescription();

            const dueDate = document.createElement("p");
            dueDate.textContent = new Date(todo.getDueDate()).toDateString();

            const priority = document.createElement("p");
            priority.textContent = `Priority: ${todo.getPriority()}`;

            const project = document.createElement("p");
            project.textContent = `Project: ${todo.getProject()}`;

            infoDiv.append(title, description, dueDate, priority, project)

            const buttonsDiv = document.createElement("div");
            buttonsDiv.classList.add("buttonsDiv");
            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";

            buttonsDiv.append(editBtn, deleteBtn)

            todoNode.append(completionDiv, infoDiv, buttonsDiv)

            mainNode.append(todoNode);
        })

        return false;
    }

    return {
        toggleTodoCreationModal,
        createTodo,
        renderTodos
    }
};

const manager = DOMManager();

document.addEventListener('click', (e) => {
    const classList = e.target.classList

    if (classList.contains("createTodoBtn") || classList.contains("closeModal")) {
        manager.toggleTodoCreationModal()
    }

    if (classList.contains("submitModalBtn")) {
        manager.createTodo();
    }

    console.log(manager.renderTodos());

})

document.addEventListener("submit", e => {
    e.preventDefault()
})