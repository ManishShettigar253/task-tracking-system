# Task Tracking System

## Prerequisites (Mac)

Ensure you have **Homebrew** installed.

```bash
# 1. Install Node.js and PostgreSQL
brew install node postgresql

# 2. Start PostgreSQL service
brew services start postgresql
```

## Setup & Run

### 1. Database Setup

```bash
# Create the database
createdb tts

# Run the schema script to create tables
psql -d tts -f backend/schema.sql
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Configure Environment Variables
cp .env.example .env
# Note: The default .env assumes your local Mac user has access to Postgres (standard behavior).
# If you used a custom setup, edit .env to set DB_USER/DB_PASSWORD.

# Start Backend Server (Runs on port 5001)
npm run dev
```

### 3. Frontend Setup

Open a new terminal.

```bash
cd frontend

# Install dependencies
npm install

# Start Frontend (Runs on port 5173)
npm run dev
```

## Usage

Open [http://localhost:5173](http://localhost:5173) in your browser.

- **Register** a new user.
- **Login** to view and manage tasks.
