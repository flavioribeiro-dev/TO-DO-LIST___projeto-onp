import { Router, Request, Response } from "express";
import TaskController from "./controllers/TaskController";

const taskController = new TaskController();

const router = Router();

router.get('/tasks', taskController.getAll)
router.get('/tasks/:id_task', taskController.getById)
router.post('/tasks/', taskController.add as any);
router.put('/tasks/:id_task', taskController.update);
// router.put('/tasks/:id', taskController.update);
// router.delete('/tasks/:id', )


export default router;