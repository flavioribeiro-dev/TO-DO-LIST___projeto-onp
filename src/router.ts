import { Router, Request, Response } from "express";
import TaskController from "./controllers/TaskController";

const taskController = new TaskController();

const router = Router();

router.get('/tasks', taskController.getAll)
// router.get('/tasks', taskController.getByStatus) // Filtrar por status
router.post('/tasks/', taskController.add as any)
// router.put('/tasks/:id', )
// router.delete('/tasks/:id', )


export default router;