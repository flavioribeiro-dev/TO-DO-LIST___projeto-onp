import { Request, Response } from "express"
import TaskService from "../services/TaskService";
import ITask from "../models/Task";

const taskService = new TaskService();

class TaskController {

    constructor() {}
    
    getAll(req: Request, res: Response) {
        const {status} = req.query as { status?: string };
        
        if(status && (status == 'completed' || status == 'in_progress' || status == 'to_do')) {
            const result = taskService.getByStatus(status);
            res.json(result);
            return;
        } else if (status && (status !== 'completed' && status !== 'in_progress' && status !== 'to_do')) {
            res.status(406);
            res.json({ error: 'status invalido' });
            return;
        }
        
        const result = taskService.getAll(); 
        res.json(result);
    }

    getById(req: Request, res: Response) {
        let { id_task } = req.params;
        
        if(id_task) {
            const result = taskService.getById(id_task as any, res);
            res.status(200);
            res.json(result);
        } else {
            res.status(206)
            res.json({error: 'invalid id_task params'});
        }
    }

    add(req: Request, res: Response) {
        const {id, descricao, date, status} = req.body;

        if(id && descricao && date && status) {     // itens obrigatórios que precisam constar na requisição
            if(status === 'completed' || status === 'in_progress' || status === 'to_do') {
                const result = taskService.add({id, descricao, date, status});
                res.json(result)
                res.status(201);
            } else {
                res.status(206);
                res.json({error: "invalid status"});
            }
        } else {
            res.json({error: 'paramets pendding'})
        }
    }
    
    update(req: Request, res: Response) {
        const id_task = req.params.id_task;
        const { id, descricao, date, status } = req.body;
        
        // 1º - confirmar se todos os dados necessários estão presentes na requisição
        if(id_task && id && descricao && date && status) {
            if(status === 'completed' || status === 'in_progress' || status === 'to_do') {

                const result = taskService.update({ id_task, id, descricao, date, status });

            } else {
                res.status(401);
                res.json({ error: 'invalid status parameter' });
            }
        } else {
            res.status(401)
            res.json({ error: "invalid parameters" });
        }
    }
    
    delete(req: Request, res: Response) {
        const id_task = req.params.id_task;

        if(id_task) {

             const result = taskService.delete(id_task as string);
             res.json(result)

        } else {
            res.json({ error: 'id_task is required' })
            res.status(401);
        }
        // console.log(id_task)
    }

}

export default TaskController;