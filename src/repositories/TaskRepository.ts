import { Request, Response } from "express";
import ITask from "../models/Task";

class TaskRepository {

    private tasks: ITask[];

    constructor() {
        this.tasks = [
            { id: '1', descricao: 'almoçar', date: '16/06/2026', status: 'completed' },
            { id: '2', descricao: 'tomar café', date: '16/06/2026', status: 'in_progress' },
            { id: '3', descricao: 'jantar', date: '16/06/2026', status: 'to_do' },
        ]
    }
 
    getQtdeTastks() {
        const qtde_tasks = this.tasks.length;
        return qtde_tasks;
    }
    
    getAll() {
        const result = this.tasks;
        return result;
    }

    getById(id_task: any) {
        return this.tasks[id_task];
    }

    add(data: ITask) {
        const obj = data;
        this.tasks.push(obj);
        return obj;
    }

    update() {
        console.log('solicitando atualização no BD')
        console.log(this.tasks[3])
    }
}

export default TaskRepository;