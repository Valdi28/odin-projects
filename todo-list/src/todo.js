function Todo() {
    let title;
    let description;
    let dueDate;
    let priority;
    let completed;
    const id = crypto.randomUUID();

    function getId() {
        return id;
    };

    function getTitle() {
        return title;
    };

    function setTitle(newTitle) {
        title = newTitle;
    };

    function getDescription() {
        return description;
    };

    function setDescription(newDescription) {
        description = newDescription;
    };

    function getDueDate() {
        return dueDate;
    };
    
    function setDueDate(newDueDate) {
        dueDate = newDueDate;
    };

    function getPriority() {
        return priority;
    };

    function setPriority(newPriority) {
        priority = newPriority;
    };

    function getCompletionStatus() {
        return completed;
    };

    function setCompletionStatus(newCompletionStatus) {
        completed = newCompletionStatus;
    };

    return {
        getId,
        getTitle,
        setTitle,
        getDescription,
        setDescription,
        getDueDate,
        setDueDate,
        getPriority,
        setPriority,
        getCompletionStatus,
        setCompletionStatus
    };
};

export default Todo;