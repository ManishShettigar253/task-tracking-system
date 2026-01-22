# Task Tracking System

This project consists of a React frontend and a Node.js/Express backend.

## Project Structure

- `frontend/`: React application using Vite.
- `backend/`: Node.js Express application with PostgreSQL.

## Prerequisites

- **Node.js** (v18+ recommended)
- **PostgreSQL** (running and accessible)

## Setup Instructions

### 1. Database Setup

Ensure PostgreSQL is running. You need to create a database named `tts` and the necessary tables.

1.  Open your terminal and log in to PostgreSQL (or use a tool like pgAdmin):
    ```bash
    psql postgres
    ```
2.  Run the commands found in `backend/psql commands`:

    ```sql
    CREATE DATABASE tts;
    \c tts

    -- Create Tasks Table
    CREATE TABLE tasks (
       id SERIAL PRIMARY KEY,
       name VARCHAR(255) NOT NULL,
       priority VARCHAR(10) CHECK (priority IN ('Low', 'Medium', 'High')) NOT NULL,
       status VARCHAR(20) CHECK (status IN ('Not started', 'In progress', 'On hold', 'Complete', 'Canceled')) NOT NULL,
       due_date DATE
    );

    -- Create Users Table
    CREATE TABLE users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL
    );
    ```

### 2. Backend Setup

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure Environment Variables:
    - Check `.env` file. The default configuration assumes:
      - User: `postgres`
      - Password: `ibm123` (CHANGE THIS to your local postgres password)
      - Database: `tts`
    - Update `.env` if your credentials differ.
4.  Start the backend server:
    ```bash
    npm run dev
    ```
    The server should start (usually on port 3000 or similar, check console output).

### 3. Frontend Setup

1.  Open a new terminal window.
2.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```
4.  Start the development server:
    ```bash
    npm run dev
    ```
5.  Open the URL shown (e.g., `http://localhost:5173`) in your browser.

## Uploading to GitHub

1.  Initialize Git (if not already done):
    ```bash
    git init
    ```
2.  Add all files:
    ```bash
    git add .
    ```
3.  Commit:
    ```bash
    git commit -m "Initial commit of Task Tracking System"
    ```
4.  Add your GitHub repository remote (replace URL):
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
    ```
5.  Push:
    ```bash
    git push -u origin master
    ```
