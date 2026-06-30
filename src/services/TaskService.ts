import { Request, Response } from "express";
import ITask from "../models/Task";
import TaskRepository from "../repositories/TaskRepository";

const taskRepository = new TaskRepository;

class TaskService {

    constructor() {}

    getAll() {
        const result = taskRepository.getAll();
        return result;
    }

    getByStatus(status: string) {
        const result = taskRepository.getAll();
        const tasks: ITask[] = [];
        result.map((obj) => {
            if(obj.status === status) {
                tasks.push(obj);
            }
        })
        return tasks;
    }

    getById(id_task: string, res: Response) {
        const result = taskRepository.getAll();
        const final = result.map((obj) => {
            if(obj.id === id_task) {
                return obj;
            }
        })
        return final;
    }

    add(data: ITask) {
        const result = taskRepository.add(data);
        return result;
    }

    update(data: any) {
        console.log(data)
    }




}

export default TaskService;