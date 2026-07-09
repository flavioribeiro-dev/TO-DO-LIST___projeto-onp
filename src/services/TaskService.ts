import { Request, response, Response } from "express";
import ITask from "../models/Task";
import TaskRepository from "../repositories/TaskRepository";
import { LargeNumberLike } from "node:crypto";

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

    getById(id_task: number) {
        id_task -= 1;
        const result = taskRepository.getById(id_task);
        // const final = result.map((obj) => {
        //     if(obj.id === id_task) {
        //         return obj;
        //     } else {
        //         return
        //     }
        // })
        // return final;
        // console.log(result)
        if(result) {
            return result;
        }
        // res.json({error: 'registro não encontrado'})
    }

    // Para consultar se existe e a posição do elemento na Array do BD...
    getIndexById(id_task: string): number | null {
        let position: number | null = null;
        const result = taskRepository.getAll();

        const index = result.map( (obj, index) => {
            if(obj.id == id_task) {
                position = index;
            }
        } )
        return position;
    }

    add(data: ITask) {
        const result = taskRepository.add(data);
        return result;
    }

    async update(data: any) {
        const position = this.getIndexById(data.id_task)
        if(position != null) {
            const result = taskRepository.update(data, position)
            return result;
        }
    }

    delete(id_task: string) {
        const position = this.getIndexById(id_task);
        return taskRepository.delete(position as number);
    }


}

export default TaskService;