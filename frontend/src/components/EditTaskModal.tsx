/* eslint-disable max-lines-per-function */
import { InlineNotification } from '@carbon/react';
import {
  DatePicker,
  DatePickerInput,
  Modal,
  Select,
  SelectItem,
  TextInput,
} from 'carbon-components-react';
import { useEffect, useState } from 'react';

import { Task } from '../types';

interface EditTaskModalProps {
  open: boolean;
  onClose: () => void;
  task: Task;
  onEditTask: (task: Task) => void;
}

const EditTaskModal: React.FC<EditTaskModalProps> = ({ open, onClose, task, onEditTask }) => {
  const [taskName, setTaskName] = useState(task.name);
  const [priority, setPriority] = useState(task.priority);
  const [status, setStatus] = useState(task.status);
  const [due_date, setDueDate] = useState<Date>(() => {
    if (task.due_date instanceof Date) {
      return task.due_date;
    }
    return new Date(task.due_date || Date.now());
  });
  const [taskNameError, setTaskNameError] = useState<string | null>(null);
  const [due_dateError, setDueDateError] = useState<string | null>(null);

  useEffect(() => {
    // Update state when task prop changes
    setTaskName(task.name);
    setPriority(task.priority);
    setStatus(task.status);
    setDueDate(
      task.due_date instanceof Date ? task.due_date : new Date(task.due_date || Date.now())
    );
  }, [task]);

  const validateForm = (): boolean => {
    let isValid = true;

    if (taskName.trim() === '') {
      setTaskNameError('Task name cannot be empty');
      isValid = false;
    } else {
      setTaskNameError(null);
    }

    if (!due_date) {
      setDueDateError('Due date cannot be empty');
      isValid = false;
    } else {
      setDueDateError(null);
    }

    return isValid;
  };

  const handleEditTask = () => {
    if (validateForm()) {
      const updatedTask: Task = {
        ...task,
        name: taskName,
        priority,
        status,
        due_date,
      };
      onEditTask(updatedTask);
      onClose();
    }
  };

  const formatDateForInput = (date: Date | null): string => {
    if (!date) return '';

    // Format the date as "YYYY-MM-DD" using local time zone
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Months are 0-indexed
    const day = date.getDate().toString().padStart(2, '0');

    return `${year}-${month}-${day}`;
  };

  return (
    <Modal
      open={open}
      onRequestClose={onClose}
      modalHeading="Edit Task"
      primaryButtonText="Save"
      secondaryButtonText="Cancel"
      onRequestSubmit={handleEditTask}>
      <p style={{ marginBottom: '1rem' }}>Edit the Details of your Task.</p>
      <TextInput
        data-modal-primary-focus
        id="text-input-1"
        labelText="Task Name"
        placeholder="e.g. Practice DSA"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        style={{ marginBottom: '1rem' }}
      />
      {taskNameError && (
        <InlineNotification
          kind="error"
          title="Error"
          subtitle={taskNameError}
          style={{ marginBottom: '1rem' }}
        />
      )}
      <Select
        id="select-1"
        labelText="Select Priority"
        value={priority}
        onChange={(e) => setPriority(e.target.value as 'Low' | 'Medium' | 'High')}
        style={{ marginBottom: '1rem' }}>
        <SelectItem value="Low" text="Low" />
        <SelectItem value="Medium" text="Medium" />
        <SelectItem value="High" text="High" />
      </Select>
      <Select
        id="select-2"
        labelText="Select Status"
        value={status}
        onChange={(e) =>
          setStatus(
            e.target.value as 'Not started' | 'In progress' | 'On hold' | 'Complete' | 'Canceled'
          )
        }
        style={{ marginBottom: '1rem' }}>
        <SelectItem value="Not started" text="Not started" />
        <SelectItem value="In progress" text="In progress" />
        <SelectItem value="On hold" text="On hold" />
        <SelectItem value="Complete" text="Complete" />
        <SelectItem value="Canceled" text="Canceled" />
      </Select>
      <DatePicker
        datePickerType="single"
        dateFormat="Y-m-d"
        onChange={(dates: Date[]) => {
          if (dates[0]) {
            setDueDate(dates[0]);
          }
        }}
        style={{ marginBottom: '1rem' }}>
        <DatePickerInput
          id="date-picker-input-1"
          labelText="Select Due Date"
          placeholder="yyyy-mm-dd"
          value={formatDateForInput(due_date)}
        />
      </DatePicker>
      {due_dateError && (
        <InlineNotification
          kind="error"
          title="Error"
          subtitle={due_dateError}
          style={{ marginBottom: '1rem' }}
        />
      )}
    </Modal>
  );
};

export default EditTaskModal;
