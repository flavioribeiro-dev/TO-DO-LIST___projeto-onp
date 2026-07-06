import { Request, response, Response } from "express";
import ITask from "../models/Task";

class TaskRepository {

    private tasks: ITask[];

    constructor() {
        this.tasks = [
            { id: '1', descricao: 'almoçar', date: '16/06/2026', status: 'completed' },
            { id: '2', descricao: 'tomar café', date: '16/06/2026', status: 'in_progress' },
            { id: '3', descricao: 'jantar', date: '16/06/2026', status: 'to_do'},
            { id: '4', descricao: 'dormir', date: '16/06/2026', status: 'to_do' },
            { id: '5', descricao: 'acordar', date: '16/06/2026', status: 'to_do' },
            { id: '6', descricao: 'academia', date: '16/06/2026', status: 'in_progress'},
            { id: '7', descricao: 'trabalhar', date: '16/06/2026', status: 'completed' },
            { id: '8', descricao: 'estudar', date: '16/06/2026', status: 'in_progress' },
            { id: '9', descricao: 'jantar', date: '16/06/2026', status: 'to_do'},
            { id: '10', descricao: 'almoçar', date: '16/06/2026', status: 'completed' },
            { id: '11', descricao: 'descansar', date: '16/06/2026', status: 'in_progress' },
            { id: '12', descricao: 'futebol', date: '16/06/2026', status: 'to_do'}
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

    update(data: any, position: number) {        
        if(this.tasks[position].descricao != data.descricao) {
            this.tasks[position].descricao = data.descricao;
        }
        if(this.tasks[position].date != data.date) {
            this.tasks[position].date = data.date;
        }
        if(this.tasks[position].status != data.status) {
            this.tasks[position].status = data.status;
        }
    }

    delete(position: number) {
        delete this.tasks[position];
        return position;
    }
}

export default TaskRepository;