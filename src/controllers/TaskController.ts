import { Request, Response } from "express"
import TaskService from "../services/TaskService";
import { GetSchema, GetByIdSchema, AddSchema, UpdateSchema, UpdateSchemaParams, DeleteSchema } from "../schemas/TaskSchema";
import ITask from "../models/Task";

const taskService = new TaskService();

class TaskController {

    constructor() {}
    
    async getAll(req: Request, res: Response) {
        try {
            await GetSchema.validate(req.query)     
            const result = taskService.getByStatus(req.query.status as string);
            res.json(result)
        } catch (error) {
            const result = taskService.getAll(); 
            res.json(result);
        }
    }

    async getById(req: Request, res: Response) {

        try {
            await GetByIdSchema.validate(req.params);

            const id_task = Number(req.params.id_task);
            const result = taskService.getById(id_task)
            res.json(result)
            res.status(200)

        } catch (error) {
            res.json({ error: error })
            res.status(401)
        }
    }

    async add(req: Request, res: Response) {
        try {

            await AddSchema.validate(req.body)
            const result = taskService.add(req.body)
            res.json(result)
            res.status(201)

        } catch (err) {
            res.json({error: err })
            res.status(406);
        }
    }
    
    async update(req: Request, res: Response) {
        const id_task = req.params.id_task;
        
        try {    
            await UpdateSchemaParams.validate(id_task);
            await UpdateSchema.validate(req.body);
            
            const { id, descricao, date, status } = req.body;
            const result = await taskService.update( {id_task, id, descricao, date, status} );
            res.json(result);
            res.status(200);

        } catch (err) {
            res.json({ error: err })
            res.status(400)
        }
    }
    
    async delete(req: Request, res: Response) {
        // const { id_task } = req.params;
        try {
            
            let id = await DeleteSchema.validate(req.params.id_task);
            console.log(id)

            const result = taskService.delete(req.params.id_task as string);
            res.json(result)
            res.status(200)

        } catch (err) {
            res.json({ error: err });
            res.status(406);
        }
    }
}

export default TaskController;