function Project() {
    let name;

    const project = {}

    project.getName = function () {
        return name;
    };

    project.setName = function (newName) {
        name = newName;
    };
    
    return project;
};

export default Project;