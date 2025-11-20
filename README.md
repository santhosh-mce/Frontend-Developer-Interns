# MERN Agent Distributor — Project

This document contains a complete project scaffold for the MERN Stack application requested: Admin login, agent creation/management, CSV upload and distribution among 5 agents, and display of distributed lists.

It uses:

* MongoDB (Mongoose)

* Express.js + Node.js backend

* React.js frontend (create-react-app)

* JWT for authentication


## ⚙️ Setup Instructions

#### 1️⃣ Clone Repo

```bash
git clone https://github.com/santhosh-mce/Frontend-Developer-Interns.git
cd Frontend-Developer-Interns
```


#### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

##### Create a .env file (see .env.example):

```bash
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
JWT_EXPIRES_IN=7d
BCRYPT_SALT_ROUNDS=10
```
##### Run backend:

```bash
npm run dev
```

3️⃣ Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
