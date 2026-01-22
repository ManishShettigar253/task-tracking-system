// src/api/taskApi.ts

import { Task } from '../types'; // Adjust the path as needed

const API_URL = 'http://localhost:5000/api/tasks'; // Adjust as needed

export const fetchTasks = async (): Promise<Task[]> => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch tasks');
  }
  return (await response.json()) as Task[]; // Corrected spacing
};

export const addTask = async (task: Task): Promise<Task> => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(task),
  });
  if (!response.ok) {
    throw new Error('Failed to add task');
  }
  return (await response.json()) as Task; // Corrected spacing
};

export const deleteTask = async (id: number): Promise<void> => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete task');
  }
};

export const editTask = async (updatedTask: Task): Promise<Task> => {
  const response = await fetch(`${API_URL}/${updatedTask.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updatedTask),
  });
  if (!response.ok) {
    throw new Error('Failed to update task');
  }
  return (await response.json()) as Task; // Corrected spacing
};
