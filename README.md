# Workflow Automation System

A full-stack web application to create and manage workflows, with user authentication.

## Features

- User registration and login
- Password hashing with bcrypt
- JWT-based authentication
- Protected routes
- Dashboard to create, view and edit workflows

## Tech Stack

- **Frontend:** React, Vite
- **Backend:** Node.js, Express
- **Database:** MongoDB
- **Authentication:** JSON Web Tokens, bcrypt

## Project Structure

```
backend/     Express API (config, controllers, middleware, models, routes)
front-end/   React app (api, components, context, pages, routes)
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Deepakray860/Workflow-automation-system.git
cd Workflow-automation-system
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend`:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
PORT=5000
```

Start the server:

```bash
node server.js
```

### 3. Set up the frontend

Open a second terminal in the project folder:

```bash
cd front-end
npm install
npm run dev
```

## Author

[Deepakray860](https://github.com/Deepakray860)
