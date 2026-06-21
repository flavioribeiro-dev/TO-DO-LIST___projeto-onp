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

    getByStatus() {
        // const tasksStatus = this.tasks.map(el ==> (else.status === status))
        return this.tasks;
    }

    add(data: ITask) {
        const obj = data;
        this.tasks.push(obj);
        return obj;
    }
}

export default TaskRepository;