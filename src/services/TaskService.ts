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

    add(data: ITask) {
        const result = taskRepository.add(data);
        return result;
    }
}

export default TaskService;