function Project() {
    let name;
    let todos = [];

    const project = {}

    project.getName = function () {
        return name;
    };

    project.setName = function (newName) {
        name = newName;
    };

    project.getTodos = function () {
        return todos
    };

    project.getTodo = function (index) {
        return todos[index];
    };

    project.addTodo = function (todo) {
        todos.push(todo)
    }

    project.deleteTodo = function (index) {
        todos.splice(index, 1);
    };

    return project;
};

export default Project;