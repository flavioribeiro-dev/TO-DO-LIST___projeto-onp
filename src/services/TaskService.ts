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

    add(data: ITask) {
        const result = taskRepository.add(data);
        return result;
    }
}

export default TaskService;