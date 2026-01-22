export interface Task {
  id: number;
  name: string;
  priority: 'Low' | 'Medium' | 'High';
  status: 'Not started' | 'In progress' | 'On hold' | 'Complete' | 'Canceled';
  due_date?: Date;
}
