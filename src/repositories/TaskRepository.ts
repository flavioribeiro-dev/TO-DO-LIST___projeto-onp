import ITask from "../models/Task";

class TaskRepository {

    private tasks: ITask[];

    constructor() {
        this.tasks = []
    }

    getAll() {
        console.log('repository - consultando todos no BD');
        return this.tasks;
    }

    add(data: ITask) {
        console.log(this.tasks);
        const obj = data;
        this.tasks.push(obj);
        console.log(this.tasks);
        return true;
    }

}

export default TaskRepository;