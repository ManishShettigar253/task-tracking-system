/* eslint-disable max-lines-per-function */
import '@carbon/styles/css/styles.css';

import { Edit, TrashCan } from '@carbon/icons-react';
import {
  Pagination,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from '@carbon/react';
import { useCallback, useState } from 'react';

import { Task } from '../types';
import EditTaskModal from './EditTaskModal';

interface DisplayTasksProps {
  tasks: Task[];
  onDeleteTask: (id: number) => void;
  onEditTask: (task: Task) => void;
}

const priorityOrder: { [key: string]: number } = {
  Low: 0,
  Medium: 1,
  High: 2,
};

const statusOrder: { [key: string]: number } = {
  'Not started': 0,
  'In progress': 1,
  'On hold': 2,
  Complete: 3,
  Canceled: 4,
};

const formatDate = (date: Date | string | undefined): string => {
  if (!date) return '-';
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  if (isNaN(dateObj.getTime())) return '-';
  const day = String(dateObj.getDate()).padStart(2, '0');
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const year = dateObj.getFullYear();
  return `${day}/${month}/${year}`;
};

const DisplayTasks: React.FC<DisplayTasksProps> = ({ tasks, onDeleteTask, onEditTask }) => {
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [sortDirection, setSortDirection] = useState<'ASC' | 'DESC'>('ASC');
  const [sortKey, setSortKey] = useState<string | null>(null);

  const handleSort = (key: string) => {
    const newDirection = sortKey === key && sortDirection === 'ASC' ? 'DESC' : 'ASC';
    setSortDirection(newDirection);
    setSortKey(key);
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    if (sortKey) {
      const aValue = a[sortKey as keyof Task] ?? '';
      const bValue = b[sortKey as keyof Task] ?? '';

      if (sortKey === 'priority') {
        const comparison =
          (priorityOrder[aValue as keyof typeof priorityOrder] ?? 0) -
          (priorityOrder[bValue as keyof typeof priorityOrder] ?? 0);
        return sortDirection === 'ASC' ? comparison : -comparison;
      }

      if (sortKey === 'status') {
        const comparison =
          (statusOrder[aValue as keyof typeof statusOrder] ?? 0) -
          (statusOrder[bValue as keyof typeof statusOrder] ?? 0);
        return sortDirection === 'ASC' ? comparison : -comparison;
      }

      if (sortKey === 'due_date') {
        // Safely handle undefined or invalid due_date values
        const aDate = a.due_date ? new Date(a.due_date) : new Date(0); // Fallback to a far past date if undefined
        const bDate = b.due_date ? new Date(b.due_date) : new Date(0); // Same for b.due_date

        // Now compare dates using getTime()
        return sortDirection === 'ASC'
          ? aDate.getTime() - bDate.getTime()
          : bDate.getTime() - aDate.getTime();
      }

      // Handle other fields (like 'name')
      if (aValue < bValue) return sortDirection === 'ASC' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'ASC' ? 1 : -1;
      return 0;
    }
    return 0;
  });

  const indexOfLastTask = currentPage * itemsPerPage;
  const indexOfFirstTask = indexOfLastTask - itemsPerPage;
  const currentTasks = sortedTasks.slice(indexOfFirstTask, indexOfLastTask);

  const handlePaginationChange = ({ page, pageSize }: { page: number; pageSize: number }) => {
    setCurrentPage(page);
    setItemsPerPage(pageSize);
  };

  const handleEditTask = useCallback(
    (updatedTask: Task) => {
      console.log('Updated Task Due Date: ', updatedTask.due_date);
      onEditTask(updatedTask); // Pass updated task to parent for re-render
      setEditModalOpen(false); // Close the modal
    },
    [onEditTask]
  );

  return (
    <div className="display-tasks-wrapper">
      <TableContainer>
        <Table aria-label="Task Table">
          <TableHead>
            <TableRow>
              <TableHeader
                sortDirection={sortKey === 'name' ? sortDirection : undefined}
                onClick={() => handleSort('name')}
                isSortable>
                Task
              </TableHeader>
              <TableHeader
                sortDirection={sortKey === 'status' ? sortDirection : undefined}
                onClick={() => handleSort('status')}
                isSortable>
                Status
              </TableHeader>
              <TableHeader
                sortDirection={sortKey === 'priority' ? sortDirection : undefined}
                onClick={() => handleSort('priority')}
                isSortable>
                Priority
              </TableHeader>
              <TableHeader
                sortDirection={sortKey === 'due_date' ? sortDirection : undefined}
                onClick={() => handleSort('due_date')}
                isSortable>
                Due Date
              </TableHeader>
              <TableHeader>Actions</TableHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            {currentTasks.map((task) => (
              <TableRow key={task.id}>
                <TableCell className="task-name-cell">{task.name}</TableCell>
                <TableCell>{task.status}</TableCell>
                <TableCell>{task.priority}</TableCell>
                <TableCell>{task.due_date ? formatDate(task.due_date) : '-'}</TableCell>
                <TableCell>
                  <div className="actions-container">
                    <button 
                      onClick={() => onDeleteTask(task.id)} 
                      className="action-btn delete-btn"
                      aria-label="Delete Task"
                    >
                      <TrashCan size={20} />
                    </button>
                    <button
                      onClick={() => {
                        setCurrentTask(task);
                        setEditModalOpen(true);
                      }}
                      className="action-btn edit-btn"
                      aria-label="Edit Task"
                    >
                      <Edit size={20} />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Pagination
        totalItems={tasks.length}
        pageSize={itemsPerPage}
        page={currentPage}
        onChange={handlePaginationChange}
        pagesUnknown={false}
        pageSizes={[5, 10]}
      />

      {/* Edit Task Modal */}
      {editModalOpen && currentTask && (
        <EditTaskModal
          open={editModalOpen}
          onClose={() => setEditModalOpen(false)}
          task={currentTask}
          onEditTask={handleEditTask} // Handle the task update when editing is done
        />
      )}
    </div>
  );
};

export default DisplayTasks;
