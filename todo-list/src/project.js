function Project(name, id) {
    const projectId = id ? id : crypto.randomUUID();


    const project = {}

    project.getName = function () {
        return name;
    };

    project.setName = function (newName) {
        name = newName;
    };

    project.getId = function () {
        return projectId
    }

    project.setId = function (newId) {
        projectId = newId
    }
    
    return project;
};

export default Project;