# Hiring.com

A modern full-stack AI-powered job platform built using Next.js, Express.js, MongoDB, Socket.IO, and Tailwind CSS.

The platform supports:

* Employer and candidate authentication
* Job posting and job applications
* Real-time one-to-one chat
* Application management
* AI-ready architecture for job recommendations and career assistance

---

# Tech Stack

## Frontend

* Next.js
* React
* TypeScript
* Tailwind CSS
* Zustand
* Axios
* Socket.IO Client

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* Socket.IO
* OpenAI API Architecture

---

# Features

## Authentication

* User registration
* Login system
* JWT authentication
* Role-based access control

## Candidate Features

* Browse jobs
* Search jobs
* View job details
* Apply for jobs
* Track application status
* Real-time chat with employers

## Employer Features

* Create jobs
* Manage posted jobs
* View applicants
* Accept/reject applications
* Real-time chat with candidates

## Real-Time Features

* One-to-one chat
* Persistent messaging
* Conversation system
* Socket.IO integration

## AI Features (Architecture Ready)

* AI chatbot integration structure
* RAG-ready backend architecture
* AI-powered job recommendation system planning

---

# Project Structure

```bash
hiring.com/
│
├── frontend/
│   ├── Next.js frontend
│
├── backend/
│   ├── Express.js API
│
└── README.md
```

---

# Installation

## Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

---

# Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```bash
http://localhost:3000
```

---

# Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend runs on:

```bash
http://localhost:5000
```

---

# Environment Variables

Create:

```bash
backend/.env
```

Example:

```env
PORT=5000

MONGO_URI=your_mongodb_uri

JWT_SECRET=your_secret_key

OPENAI_API_KEY=your_openai_api_key
```

---

# Future Improvements

* AI-powered job matching
* Resume upload and analysis
* Notifications system
* Advanced AI assistant
* Video interviews
* Resume ATS scoring
* Docker deployment
* Redis caching and queues
* Email notifications

---

# Learning Goals

This project was built to learn:

* Full-stack development
* Real-time applications
* Authentication systems
* AI integration architecture
* Tailwind CSS UI design
* SaaS application architecture

---

# Author

Amaljith
