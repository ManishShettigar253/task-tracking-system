CREATE DATABASE tts;

\c tts

CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    priority VARCHAR(10) CHECK (priority IN ('Low', 'Medium', 'High')) NOT NULL,
    status VARCHAR(20) CHECK (status IN ('Not started', 'In progress', 'On hold', 'Complete', 'Canceled')) NOT NULL,
    due_date DATE
);

INSERT INTO tasks (name, priority, status, due_date) VALUES
('Task 1', 'Low', 'Not started', '2024-11-01'),
('Task 2', 'Medium', 'In progress', '2024-11-05'),
('Task 3', 'High', 'Complete', '2024-10-15'),
('Task 4', 'Low', 'On hold', '2024-11-10'),
('Task 5', 'Medium', 'Canceled', '2024-10-20'),
('Task 6', 'High', 'Not started', '2024-12-01'),
('Task 7', 'Low', 'In progress', '2024-11-15'),
('Task 8', 'Medium', 'Complete', '2024-10-30'),
('Task 9', 'High', 'On hold', '2024-12-05'),
('Task 10', 'Low', 'Canceled', '2024-11-25');

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);
