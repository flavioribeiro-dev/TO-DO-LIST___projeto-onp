import ITask from "../models/Task";
import TaskRepository from "../repositories/TaskRepository";

const taskRepository = new TaskRepository;

class TaskService {

    constructor() {}

    getAll() {
        console.log('service ok - consultando todos');
        const result = taskRepository.getAll();
        console.log(result)
    }

    add(data: ITask) {
        console.log('adicionando 321')
        // console.log(data)
        const result = taskRepository.add(data);
        return result;
    }

}

export default TaskService;