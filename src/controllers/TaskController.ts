import { Request } from "express"
import TaskService from "../services/TaskService";

const taskService = new TaskService();

class TaskController {

    constructor() {}

    // getAll() {
    //     const result = taskService.getAll()
    // }
    
    getAll() {
        console.log('controller - consultando todos');
        const result = taskService.getAll();
    }
    
    add(req: Request, res: Response) {
        const {descricao, date, status} = req.body;
        if(descricao && date && status) {
            console.log('adicionando uma nova tarefa');
            const result = taskService.add({descricao, date, status});
            if(result) {
                console.log('deu certo tudo ok7');
            }
        }
    }
    
    update() {}
    
    delete() {}

}

export default TaskController;