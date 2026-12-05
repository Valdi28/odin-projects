import Project from "./project.js";
import Todo from "./todo.js";

function Storage() {
    const obj = {};

    obj.wipeStorage = function () {
        localStorage.clear()
    }

    obj.saveTodos = function (todos) {
        const idOrder = [];

        todos.map(todo => {
            localStorage["todos"] = ""

            const todoId = todo.getId();

            idOrder.push(todoId);

            const title = todo.getTitle();
            const description = todo.getTitle();
            const dueDate = todo.getDueDate();
            const priority = todo.getPriority();
            const completed = todo.getCompletionStatus();
            const projectId = todo.getProject() ? todo.getProject().getId() : undefined


            
            localStorage.setItem(`todos.${todoId}.title`, title)
            localStorage.setItem(`todos.${todoId}.description`, description)
            localStorage.setItem(`todos.${todoId}.dueDate`, dueDate)
            localStorage.setItem(`todos.${todoId}.priority`, priority)
            localStorage.setItem(`todos.${todoId}.completed`, completed)
            localStorage.setItem(`todos.${todoId}.projectId`, projectId)
        })

        localStorage.setItem("todos.idOrder", JSON.stringify(idOrder));
    }

    obj.loadTodos = function () {
        const idOrder = JSON.parse(localStorage.getItem("todos.idOrder"))

        if (!idOrder) return

        const todos = []

        idOrder.map(id => {
            const title = localStorage.getItem(`todos.${id}.title`);
            const description = localStorage.getItem(`todos.${id}.description`);
            const dueDate = localStorage.getItem(`todos.${id}.dueDate`);
            const priority = localStorage.getItem(`todos.${id}.priority`);
            const completed = localStorage.getItem(`todos.${id}.completed`);
            const projectId = localStorage.getItem(`todos.${id}.projectId`);
            const todo = Todo(title, description, dueDate, priority, completed, projectId, id);

            todos.push(todo);
        })

        return todos
    }

    obj.saveProjects = function (projects) {
        const idOrder = [];

        projects.map(project => {

            const projectId = project.getId();

            const name = project.getName();

            idOrder.push(projectId)
            
            localStorage.setItem(`projects.${projectId}.name`, name)
        })

        localStorage.setItem("projects.idOrder", JSON.stringify(idOrder));

        console.log('storage xdd');
        
    }
    
    obj.loadProjects = function () {
        const idOrder = JSON.parse(localStorage.getItem("projects.idOrder"))

        if (!idOrder) return

        const projects = []

        idOrder.map(id => {
            const name = localStorage.getItem(`projects.${id}.name`);
            const project = Project(name, id)

            projects.push(project);
        })

        return projects
    }

    return obj
}

export default Storage;