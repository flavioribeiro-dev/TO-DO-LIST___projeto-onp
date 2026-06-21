import { Request, Response } from "express";
import ITask from "../models/Task";

class TaskRepository {

    private tasks: ITask[];

    constructor() {
        this.tasks = []
    }

    getAll() {
        const result = this.tasks;
        return result;
    }

    add(data: ITask) {
        const obj = data;
        this.tasks.push(obj);
        return obj;
    }
}

export default TaskRepository;