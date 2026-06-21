import { Request, Response } from "express"
import TaskService from "../services/TaskService";
import ITask from "../models/Task";

const taskService = new TaskService();

class TaskController {

    constructor() {}
    
    getAll(req: Request, res: Response) {
        const {status} = req.query;

        if(status && (status === 'completed' || status === 'in_progress' || status === 'to_do')) {  
            // console.log('ok')
            taskService.getByStatus(status);
        } else {
            // console.log('status invalido')
            return
        }
        
        const result = taskService.getAll();    // Buscando todas as tarefas...
        console.log(result)
        return result;
    }
    
    add(req: Request, res: Response) {
        const {descricao, date, status} = req.body;

        if(descricao && date && status) {
            if(status === 'completed' || status === 'in_progress' || status === 'to_do') {
                const result = taskService.add({descricao, date, status});
                // console.log(result)
                res.json(result)
                res.status(201);
            } else {
                res.status(406);
                res.json({error: "invalid status"});
            }
        } else {
            res.json({error: 'paramets pendding'})
        }
    }
    
    update() {}
    
    delete() {}

}

export default TaskController;