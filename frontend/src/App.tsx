/* eslint-disable @typescript-eslint/no-floating-promises */
/* eslint-disable @typescript-eslint/no-misused-promises */
/* eslint-disable max-lines-per-function */
import './App.css';

import { Add } from '@carbon/icons-react';
import { Button } from 'carbon-components-react';
import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation } from 'react-router-dom';

import { addTask, deleteTask, editTask, fetchTasks } from './api/taskApi';
import About from './components/About';
import AddTaskModal from './components/AddTaskModal';
import DisplayTasks from './components/DisplayTasks';
import Footer from './components/Footer';
import Home from './components/Home';
import Login from './components/Login';
import NavBar from './components/NavBar';
import SearchBar from './components/SearchBar';
import Signup from './components/Signup';
import Team from './components/Team';
import { Task } from './types';

const AppContent: React.FC = () => {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [userToken, setUserToken] = useState<string | null>(null);
  const [isSigningUp, setIsSigningUp] = useState<boolean>(false);
  
  const location = useLocation();

  useEffect(() => {
    const loadTasks = async (): Promise<void> => {
      if (isLoggedIn && userToken) {
        try {
          const data: Task[] = await fetchTasks();
          setTasks(data);
        } catch (error) {
          console.error(error);
        }
      }
    };
    loadTasks();
  }, [isLoggedIn, userToken]);

  const filteredTasks = tasks.filter((task) => {
    const query = searchQuery.toLowerCase();
    return (
      task.name.toLowerCase().includes(query) ||
      task.priority.toLowerCase().includes(query) ||
      task.status.toLowerCase().includes(query) ||
      (task.due_date && task.due_date.toLocaleString().toLowerCase().includes(query))
    );
  });

  const addTaskHandler = async (task: Task): Promise<void> => {
    try {
      const newTask: Task = await addTask(task);
      setTasks((prevTasks) => [...prevTasks, newTask]);
      setShowModal(false);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteTaskHandler = async (id: number): Promise<void> => {
    try {
      await deleteTask(id);
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  const editTaskHandler = async (updatedTask: Task): Promise<void> => {
    try {
      const newTask: Task = await editTask(updatedTask);
      setTasks((prevTasks) => prevTasks.map((task) => (task.id === newTask.id ? newTask : task)));
    } catch (error) {
      console.error(error);
    }
  };

  // MNC Best Practice: Show footer only on public/informational pages
  const publicPages = ['/home', '/about', '/team'];
  const showFooter = publicPages.includes(location.pathname);

  return (
    <div className="mainContainer">
      <NavBar 
        isLoggedIn={isLoggedIn} 
        onLogout={() => {
          setIsLoggedIn(false);
          setUserToken(null);
          setTasks([]);
        }} 
      />

      <div className="content">
        <Routes>
          <Route
            path="/"
            element={
              isLoggedIn ? (
                <Navigate to="/home" />
              ) : isSigningUp ? (
                <Signup
                  onLogin={(token) => {
                    setUserToken(token);
                    setIsLoggedIn(true);
                    setIsSigningUp(false);
                  }}
                  onSwitchToLogin={() => setIsSigningUp(false)} // Toggle to login view
                />
              ) : (
                <Login
                  onLogin={(token) => {
                    setUserToken(token);
                    setIsLoggedIn(true);
                  }}
                  onSwitchToSignup={() => setIsSigningUp(true)} // Toggle to signup view
                />
              )
            }
          />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route
            path="/tasks"
            element={
              isLoggedIn ? (
                <>
                  <div className="searchBtnModalContainer">
                    <SearchBar onSearch={setSearchQuery} />
                    <Button
                      onClick={() => setShowModal(true)}
                      size="md"
                      renderIcon={Add}
                      iconDescription="Add"
                      className="add-task-btn">
                      Add
                    </Button>
                    <AddTaskModal
                      open={showModal}
                      onClose={() => setShowModal(false)}
                      onAddTask={addTaskHandler}
                    />
                  </div>
                  <DisplayTasks
                    tasks={filteredTasks}
                    onDeleteTask={deleteTaskHandler}
                    onEditTask={editTaskHandler}
                  />
                </>
              ) : (
                <Navigate to="/" />
              )
            }
          />
        </Routes>
      </div>

      {showFooter && <Footer />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
