import pool from '../db';

export interface Task {
    id?: number;
    name: string;
    priority: 'Low' | 'Medium' | 'High';
    status: 'Not started' | 'In progress' | 'On hold' | 'Complete' | 'Canceled';
    due_date?: Date;
}

const TaskModel = {
    getAllTasks: async (): Promise<Task[]> => {
        const result = await pool.query('SELECT * FROM tasks');
        return result.rows;
    },

    getTaskById: async (id: number): Promise<Task | null> => {
        const result = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
        return result.rows[0] || null;
    },

    createTask: async (task: Task): Promise<Task> => {
        const { name, priority, status, due_date } = task;
        const result = await pool.query(
            'INSERT INTO tasks (name, priority, status, due_date) VALUES ($1, $2, $3, $4) RETURNING *',
            [name, priority, status, due_date]
        );
        return result.rows[0];
    },

    updateTask: async (id: number, task: Task): Promise<Task | null> => {
        const { name, priority, status, due_date } = task;
        const result = await pool.query(
            'UPDATE tasks SET name = $1, priority = $2, status = $3, due_date = $4 WHERE id = $5 RETURNING *',
            [name, priority, status, due_date, id]
        );
        return result.rows[0] || null;
    },

    deleteTask: async (id: number): Promise<void> => {
        await pool.query('DELETE FROM tasks WHERE id = $1', [id]);
    },
};

export default TaskModel;
