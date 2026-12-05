function Project() {
    let name;
    const id = crypto.randomUUID();


    const project = {}

    project.getName = function () {
        return name;
    };

    project.setName = function (newName) {
        name = newName;
    };

    project.getId = function () {
        return id
    }
    
    return project;
};

export default Project;