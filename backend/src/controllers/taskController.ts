import { Request, Response } from 'express';
import TaskModel, { Task } from '../models/tasks';

const taskController = {
    getAllTasks: async (req: Request, res: Response) => {
        const tasks = await TaskModel.getAllTasks();
        res.json(tasks);
    },

    getTaskById: async (req: Request, res: Response) => {
        const task = await TaskModel.getTaskById(Number(req.params.id));
        if (task) {
            res.json(task);
        } else {
            res.status(404).json({ message: 'Task not found' });
        }
    },

    createTask: async (req: Request, res: Response) => {
        const newTask = await TaskModel.createTask(req.body);
        res.status(201).json(newTask);
    },

    updateTask: async (req: Request, res: Response) => {
        const updatedTask = await TaskModel.updateTask(Number(req.params.id), req.body);
        if (updatedTask) {
            res.json(updatedTask);
        } else {
            res.status(404).json({ message: 'Task not found' });
        }
    },

    deleteTask: async (req: Request, res: Response) => {
        await TaskModel.deleteTask(Number(req.params.id));
        res.status(204).send();
    },
};

export default taskController;
