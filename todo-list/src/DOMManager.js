import MainController from "./index.js";

import Storage from "./persistentStorage.js";

function DOMManager() {
    let activeProject;

    const storage = Storage();
    const controller = MainController()

    function toggleTodoCreationModal() {
        const todoCreationModal = document.querySelector(".todoModal");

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

        const projectInput = document.querySelector("#project-select");
        const projectId = projectInput.value

        const form = document.querySelector(".todoModal form")



        if (form.checkValidity()) {
            controller.createTodo(title, description, dueDate, priority, false, projectId)
        }

    }

    function renderTodos() {
        let todos = controller.getTodos();

        if (activeProject && todos) {
            todos = todos.filter(todo => todo.getProjectId() == activeProject.getId())
        }

        const mainNode = document.querySelector(".main .content");

        mainNode.innerHTML = "";

        if (!todos) return

        

        todos.map((todo, index) => {
            const todoNode = document.createElement("div");
            todoNode.classList.add("todo");
            todoNode.dataset.nodeId = todo.getId();

            const completionDiv = document.createElement("div");
            completionDiv.classList.add("completionDiv");
            const completedInput = document.createElement("input");
            completedInput.type = "checkbox"
            completedInput.classList.add("completionInput");
            completedInput.checked = todo.getCompletionStatus();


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

            const projectElement = document.createElement("p");
            const project = controller.getProjectById(todo.getProjectId())

            
            projectElement.textContent = `Project: ${project ? project.getName() : "Undefined"}`;

            infoDiv.append(title, description, dueDate, priority, projectElement)

            const buttonsDiv = document.createElement("div");
            buttonsDiv.classList.add("buttonsDiv");
            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.classList.add("editBtn");

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.classList.add("deleteBtn");

            buttonsDiv.append(editBtn, deleteBtn)

            todoNode.append(completionDiv, infoDiv, buttonsDiv)

            mainNode.append(todoNode);

            if (todo.getCompletionStatus() == true) {
                todoNode.classList.add("completed");
                title.classList.add("line")
            }
        })

    }

    function deleteTodo(id) {
        const todo = controller.getTodoById(id);


        if (todo) {

            let todos = controller.getTodos()

            const todoIndex = todos.indexOf(todo);

            todos.splice(todoIndex, 1)

            controller.setTodos(todos);
        }

        manager.renderTodos()
    }

    function createTodoModal(type, todoId) {
        if (document.querySelector(".todoModal")) return

        const modalBackground = document.createElement("div");
        modalBackground.classList.add("modalBackground")

        const body = document.querySelector("body");

        const todoModal = document.createElement("div");
        todoModal.classList.add("todoModal");

        const header = document.createElement("h2");

        const closeBtn = document.createElement("button");
        closeBtn.classList.add("closeModal");
        closeBtn.textContent = "Close";

        const form = document.createElement("form");

        const titleLabel = document.createElement("label");
        titleLabel.htmlFor = "title";
        titleLabel.textContent = "Title:";
        const title = document.createElement("input");
        title.id = "title";
        title.required = true;
        title.type = "text";

        const descriptionLabel = document.createElement("label");
        descriptionLabel.htmlFor = "description";
        descriptionLabel.textContent = "Description:";
        const description = document.createElement("input");
        description.id = "description";
        description.required = true;
        description.type = "text";

        const dueDateLabel = document.createElement("label");
        dueDateLabel.htmlFor = "duedate";
        dueDateLabel.textContent = "Due Date:";
        const dueDate = document.createElement("input");
        dueDate.id = "duedate";
        dueDate.required = true;
        dueDate.type = "date";

        const priorityLabel = document.createElement("label");
        priorityLabel.htmlFor = "priority-select";
        priorityLabel.textContent = "Priority:"
        const priority = document.createElement("select");
        priority.id = "priority-select";
        priority.name = "priority";
        priority.required = true;

        const lowPriority = document.createElement("option");
        lowPriority.value = "low";
        lowPriority.textContent = "Low";

        const mediumPriority = document.createElement("option");
        mediumPriority.value = "medium";
        mediumPriority.textContent = "Medium";

        const highPriority = document.createElement("option");
        highPriority.value = "high";
        highPriority.textContent = "High";

        const projectLabel = document.createElement("label");
        projectLabel.htmlFor = "project-select";
        projectLabel.textContent = "Project:"
        const projectSelect = document.createElement("select");
        projectSelect.id = "project-select";
        projectSelect.name = "project";
        projectSelect.required = true;

        const noProject = document.createElement("option");
        noProject.value = "undefined";
        noProject.textContent = "No Project";

        const projects = controller.getProjects();


        projectSelect.append(noProject);
        if (projects) {
            projects.map((project) => {
                const projectOption = document.createElement("option");

                projectOption.value = project.getId();
                projectOption.textContent = project.getName();

                projectSelect.append(projectOption);
            })
        }

        priority.append(lowPriority, mediumPriority, highPriority);

        const submitBtn = document.createElement("button");
        submitBtn.type = "submit";
        submitBtn.classList.add("submitModalBtn");
        submitBtn.textContent = "Add";

        form.append(titleLabel, title, descriptionLabel, description, dueDateLabel, dueDate, priorityLabel, priority, projectLabel, projectSelect, submitBtn);

        todoModal.append(header, closeBtn, form);

        if (type == "create") {
            header.textContent = "New Todo"

            submitBtn.onclick = () => manager.createTodo();
        } else if (type == "edit") {

            const todo = controller.getTodoById(todoId);

            header.textContent = "Edit Todo"
            submitBtn.textContent = "Edit";

            const todoTitle = todo.getTitle();
            const todoDescription = todo.getDescription();
            const todoDueDate = todo.getDueDate();
            const todoPriority = todo.getPriority();
            const todoCompleted = todo.getCompletionStatus();

            title.value = todoTitle
            description.value = todoDescription;
            dueDate.value = todoDueDate;
            priority.value = todoPriority;
            projectSelect.value = todo.getProjectId();

            submitBtn.onclick = () => {
                controller.editTodo(todoId, title.value, description.value, dueDate.value, priority.value, todoCompleted, projectSelect.value);
                manager.renderTodos();

            };
        }

        body.append(modalBackground, todoModal);
    }



    function getTodoNodeById(id) {
        const node = document.querySelector(`div[data-node-id="${id}"]`);

        return node
    }

    function toggleTodoCompletion(id) {
        controller.toggleTodoCompletion(id);
        const currentCompletionStatus = controller.getTodoById(id).getCompletionStatus()

        const node = getTodoNodeById(id);

        manager.renderTodos();
    }

    function addProject() {
        const form = document.querySelector(".projectCreation");

        if (form.checkValidity()) {
            const projectNameInput = document.querySelector("#project-name");

            controller.createProject(projectNameInput.value);

            renderProjects()
        }
    }

    function renderProjects() {
        const showAllBtn = document.querySelector(".showAllProjects");
        if (!activeProject) {

            showAllBtn.classList.add("activeProject");
        } else {
            showAllBtn.classList.remove("activeProject");
        }

        const projectsContainer = document.querySelector(".dinamicLoadingProjects");

        projectsContainer.innerHTML = "";

        const projects = controller.getProjects();

        if (!projects) return

        projects.map(project => {
            const projectNode = document.createElement("div");
            projectNode.dataset.projectId = project.getId();
            projectNode.classList.add("project");

            const name = document.createElement("button");
            name.textContent = project.getName();
            name.classList.add("switchProjectBtn")

            if (activeProject && project.getId() == activeProject.getId()) {
                name.classList.add("activeProject");

            }

            const deleteBtn = document.createElement("button");
            deleteBtn.classList.add("projectDeleteBtn");
            deleteBtn.textContent = "Delete"

            projectNode.append(name, deleteBtn);

            projectsContainer.append(projectNode);
        })
    }

    function setActiveProject(projectId) {
        if (!projectId) {
            activeProject = undefined;

            renderProjects()
            return
        }

        const project = controller.getProjectById(projectId);

        activeProject = project;

        renderProjects()
    }

    function loadStoredData() {
        const projects = storage.loadProjects();
        controller.setProjects(projects ? projects : []);

        const todos = storage.loadTodos()

        

        controller.setTodos(todos ? todos : [])

        renderProjects();
        renderTodos();

        

    }

    function deleteProject(id) {
        controller.deleteProject(id);

        renderProjects()
        renderTodos()
        

        if (activeProject && activeProject.getId() == id) {
            setActiveProject()
        }
    }

    return {
        toggleTodoCreationModal,
        createTodo,
        renderTodos,
        deleteTodo,
        createTodoModal,
        addProject,
        toggleTodoCompletion,
        setActiveProject,
        renderProjects,
        loadStoredData,
        deleteProject
    }
};

const manager = DOMManager();

document.addEventListener('click', (e) => {
    const classList = e.target.classList


    if (classList.contains("closeModal")) {
        const modal = document.querySelector(".todoModal");
        const modalBackground = document.querySelector(".modalBackground")
        modal.remove()
        modalBackground.remove()
    }

    if (classList.contains("editBtn")) {
        const editTodo = e.target.parentElement.parentElement;

        const nodeId = editTodo.dataset.nodeId;
        manager.createTodoModal("edit", nodeId);
    }

    if (classList.contains("createTodoBtn")) {
        manager.createTodoModal("create");
    }

    if (classList.contains("deleteBtn")) {
        const deleteItem = e.target.parentElement.parentElement;



        const deleteItemId = deleteItem.dataset.nodeId

        manager.deleteTodo(deleteItemId)
    }

    if (classList.contains("completionInput")) {
        const node = e.target.parentElement.parentElement;

        const nodeId = node.dataset.nodeId;

        manager.toggleTodoCompletion(nodeId);


    }

    if (classList.contains("addProjectBtn")) {


        manager.addProject();
    }

    if (classList.contains("createProjectBtn")) {
        const projectCreationForm = document.querySelector(".projectCreation");

        projectCreationForm.classList.toggle("hidden");
    }

    if (classList.contains("switchProjectBtn")) {
        const projectNode = e.target.parentElement
        const projectId = projectNode.dataset.projectId

        manager.setActiveProject(projectId);
    }

    if (classList.contains("showAllProjects")) {
        manager.setActiveProject()
        manager.renderProjects()
    }

    if (classList.contains("projectDeleteBtn")) {
        const projectNode = e.target.parentElement;
        const projectId = projectNode.dataset.projectId;

        manager.deleteProject(projectId);
    }

    manager.renderTodos()

})

document.addEventListener("submit", e => {
    e.preventDefault()
})

document.addEventListener("DOMContentLoaded", () => {

    manager.loadStoredData();
})