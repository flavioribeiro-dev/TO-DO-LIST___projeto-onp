import { Request, Response } from "express"
import TaskService from "../services/TaskService";
import ITask from "../models/Task";

const taskService = new TaskService();

class TaskController {

    constructor() {}
    
    getAll(req: Request, res: Response) {
        // const {status} = req.query;
        // console.log(status)

        // if(status && (status === 'completed' || status === 'in_progress' || status === 'to_do')) {  
        //     const result = taskService.getByStatus(status);
        // } else {
        //     res.json({error: 'status invalido'})
        //     res.status(406);
        // }
        
        const result = taskService.getAll();    // Buscando todas as tarefas...
        console.log(result)
        res.json(result);
    }

    getById(req: Request, res: Response) {
        let id_task = req.params.id;
        
        if(id_task) {
            const result = taskService.getById(id_task as string, res);
            res.json(result);
            return
        } else {
            res.json({error: 'invalid id_task params'});
            res.status(401);
            return
        }
    }

    add(req: Request, res: Response) {
        const {id, descricao, date, status} = req.body;

        if(id && descricao && date && status) {
            if(status === 'completed' || status === 'in_progress' || status === 'to_do') {
                const result = taskService.add({id, descricao, date, status});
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
    
    update(req: Request, res: Response) {
        const { descricao, date, status } = req.query;
        let id = req.params.id;
        
        const result = taskService.update({id, descricao, date, status} as ITask);
    }
    
    delete() {}

}

export default TaskController;