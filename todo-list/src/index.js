import Todo from './todo.js';
import Project from './project.js';
import Storage from './persistentStorage.js'

function MainController() {
    let projects = [];
    let todos = [];

    const storage = Storage()

    function setProjects(newProjects) {
        projects = newProjects;
    }

    function createProject(name) {
        const project = Project();

        project.setName(name);

        projects.push(project);

        storage.wipeStorage()
        storage.saveTodos(todos);
        storage.saveProjects(projects);

        return project;
    };

    function createTodo(title, description, dueDate, priority, completed, projectId) {
        const todo = Todo();

        todo.setTitle(title);
        todo.setDescription(description);
        todo.setDueDate(dueDate);
        todo.setPriority(priority);
        todo.setCompletionStatus(completed);
        todo.setProjectId(projectId);

        
        

        todos.push(todo);

        storage.wipeStorage()
        storage.saveTodos(todos);
        storage.saveProjects(projects);
        return todo;


    };

    function getProjectById(id) {
        const project = projects.filter(project => {
            return project.getId() == id
            
        })[0]

        return project
    }

    function getTodos(project) {
        if (!project) {
            return todos;
        }

        return todos.filter(todo => todo.getProject() === project);
    };

    function setTodos(newTodos) {
        todos = newTodos;

        storage.wipeStorage()
        storage.saveTodos(todos);
        storage.saveProjects(projects);
    }

    function getTodoById(id) {

        const todo = todos.filter(todo => todo.getId() == id);


        if (todo) {
            return todo[0]
        }

        return undefined
    }

    function editTodo(id, title, description, dueDate, priority, completed, projectId) {

        const todo = getTodoById(id);
        const todoIndex = todos.indexOf(todo);
        
        console.log(title!=null);
        

        if (title!=null) todo.setTitle(title);
        if (description!=null) todo.setDescription(description);
        if (dueDate!=null) todo.setDueDate(dueDate);
        if (priority!=null) todo.setPriority(priority);
        if (completed!=null) todo.setCompletionStatus(completed);
        if (projectId!=null) todo.setProjectId(projectId);
        
        todos[todoIndex] = todo;

        storage.wipeStorage()
        storage.saveTodos(todos);
        storage.saveProjects(projects);
    }

    function toggleTodoCompletion(id) {
        const todo = getTodoById(id);
        const todoIndex = todos.indexOf(todo);

        const completionStatus = todo.getCompletionStatus();

        todo.setCompletionStatus(completionStatus ? false : true)

        todos[todoIndex] = todo;

        storage.wipeStorage()
        storage.saveTodos(todos);
        storage.saveProjects(projects);
        
    }

    function getProjects() {
        return projects;
    };

    function deleteProject(id) {
        const project = projects.filter(project => project.getId() == id)[0];

        const index = projects.indexOf(project);

        projects.splice(index, 1);

        const projectTodos = todos.filter(todo => todo.getProjectId() == id).map(todo => {
            editTodo(todo.getId(), null, null, null, null, null, undefined)
        })

        storage.wipeStorage()
        storage.saveTodos(todos);
        storage.saveProjects(projects);
    }


    return {
        createProject,
        createTodo,
        getTodos,
        getProjects,
        getTodoById,
        setTodos,
        editTodo,
        toggleTodoCompletion,
        getProjectById,
        setProjects,
        deleteProject
    }
};

export default MainController;