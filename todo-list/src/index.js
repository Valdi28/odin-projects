import Todo from './todo.js';
import Project from './project.js';

function MainController() {
    const projects = [];
    let todos = [];

    function createProject(name) {
        const project = Project();

        project.setName(name);

        projects.push(project);

        return project;
    };

    function createTodo(title, description, dueDate, priority, completed, project) {
        const todo = Todo();

        todo.setTitle(title);
        todo.setDescription(description);
        todo.setDueDate(dueDate);
        todo.setPriority(priority);
        todo.setCompletionStatus(completed);
        todo.setProject(project);

        todos.push(todo);

        return todo;
    };

    function getTodos(project) {
        if (!project) {
            return todos;
        }

        return todos.filter(todo => todo.getProject() === project);
    };

    function setTodos(newTodos) {
        todos = newTodos;
    }

    function getTodoById(id) {
        const todo = todos.filter(todo => todo.getId() == id);

        if (todo) {
            return todo[0]
        }

        return undefined
    }

    function getProjects() {
        return projects;
    };

    return {
        createProject,
        createTodo,
        getTodos,
        getProjects,
        getTodoById,
        setTodos
    }
};

export default MainController;