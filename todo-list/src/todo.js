function Todo() {
    let title;
    let description;
    let dueDate;
    let priority;
    let completed;
    let project = undefined;
    const id = crypto.randomUUID();

    const todo = {};

    todo.getId = function () {
        return id;
    };

    todo.getTitle = function () {
        return title;
    };

    todo.setTitle = function (newTitle) {
        title = newTitle;
    };

    todo.getDescription = function () {
        return description;
    };

    todo.setDescription = function (newDescription) {
        description = newDescription;
    };

    todo.getDueDate = function () {
        return dueDate;
    };
    
    todo.setDueDate = function (newDueDate) {
        dueDate = newDueDate;
    };

    todo.getPriority = function () {
        return priority;
    };

    todo.setPriority = function (newPriority) {
        priority = newPriority;
    };

    todo.getCompletionStatus = function () {
        return completed;
    };

    todo.setCompletionStatus = function (newCompletionStatus) {
        completed = newCompletionStatus;
    };

    todo.getProject = function () {
        return project;
    };

    todo.setProject = function (newProject) {
        project = newProject;
    };

    return todo;
};

export default Todo;