import Todo from './todo.js';
import Project from './project.js';

function MainController() {
    const projects = [];
    const todos = [];

    function createProject(name) {
        const project = Project();

        project.setName(name);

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

        return todo;
    };

    function getTodos(project) {
        if (!project) {
            return todos;
        }

        return todos.filter(todo => todo.getProject() === project);
    }
};
