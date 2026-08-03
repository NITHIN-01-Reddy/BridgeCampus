# 🎓 BridgeCampus

> An AI-powered campus collaboration platform connecting **Students, Teachers, Mentors, Alumni, and Recruiters** in one unified ecosystem.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb)
![JWT](https://img.shields.io/badge/Auth-JWT-orange)
![Gemini](https://img.shields.io/badge/AI-Google%20Gemini-blueviolet)

---

# 🚀 Overview

BridgeCampus is a full-stack AI-powered campus platform designed to improve collaboration between students, teachers, mentors, alumni, and recruiters.

It provides a modern SaaS experience with AI assistance, mentorship recommendations, webinars, learning resources, networking, and career guidance.

---

# ✨ Features

## 🔐 Authentication

- User Registration
- Secure Login
- JWT Authentication
- Role-Based Access Control

### Supported Roles

- 👨‍🎓 Student
- 👨‍🏫 Teacher
- 🎯 Mentor
- 🎓 Alumni
- 👨‍💼 Recruiter *(Upcoming)*
- 👑 Admin

---

# 🏠 Landing Page

Modern SaaS Landing Page including

- Hero Section
- Statistics
- Features
- Platform Preview
- Timeline
- Testimonials
- FAQ
- CTA Section
- Responsive Design

---

# 👨‍🎓 Student Module

- Student Dashboard
- LMS Courses
- Webinar Access
- Mentor Recommendations
- Alumni Recommendations
- Profile Management
- Connections *(In Progress)*

---

# 🤖 BridgeAI

BridgeAI is an AI Campus Assistant powered by Google Gemini.

Current Features

- AI Chat
- Coding Help
- Learning Assistant
- Career Guidance
- Interview Preparation
- Project Suggestions
- Roadmap Generation

Upcoming Features

- Resume Review
- Mock Interview
- PDF Chat
- Document Chat
- Quiz Generator
- Voice Assistant
- RAG Knowledge Base

---

# 🧠 Recommendation System

BridgeCampus includes an intelligent recommendation engine.

- Mentor Recommendation (KNN)
- Alumni Recommendation (KNN)

Future

- Recruiter Recommendation
- Course Recommendation
- Internship Recommendation

---

# 💻 Tech Stack

## Frontend

- React 19
- React Router
- Tailwind CSS
- Framer Motion
- Axios
- React Markdown
- Lucide React

---

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer
- Socket.io

---

## AI

- Google Gemini API
- Google GenAI SDK

---

# 📂 Project Structure

```
BridgeCampus
│
├── client
│   ├── src
│   ├── public
│   └── package.json
│
├── server
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── services
│   ├── socket
│   └── package.json
│
├── README.md
└── .gitignore
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/NITHIN-01-Reddy/BridgeCampus.git

cd BridgeCampus
```

---

## Backend

```bash
cd server

npm install

npm run dev
```

---

## Frontend

```bash
cd client

npm install

npm run dev
```

---

# 🔑 Environment Variables

## Server

Create `.env`

```env
PORT=5000

MONGO_URI=YOUR_MONGODB_URI

JWT_SECRET=YOUR_SECRET

GEMINI_API_KEY=YOUR_GEMINI_API_KEY

GEMINI_MODEL=models/gemini-3.5-flash
```

---

## Client

Create `.env`

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

---

# 🌐 Application Flow

```
React Frontend
        │
        ▼
Axios API
        │
        ▼
Express Server
        │
        ▼
Controllers
        │
        ▼
Services
        │
        ▼
MongoDB
        │
        ▼
Google Gemini API
```




---

# 🚀 Future Roadmap

## Phase 1

- Authentication
- Student Dashboard
- Landing Page

## Phase 2

- BridgeAI
- Recommendation Engine

## Phase 3

- Resume Analyzer
- Mock Interview

## Phase 4

- PDF Chat
- RAG
- Voice AI

## Phase 5

- Recruiter Portal
- Placement Analytics
- AI Career Coach

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch

```
git checkout -b feature/new-feature
```

3. Commit changes

```
git commit -m "Added new feature"
```

4. Push

```
git push origin feature/new-feature
```

5. Open a Pull Request

---

# 📝 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

**Nithin and Team**

GitHub:
https://github.com/NITHIN-01-Reddy



---

⭐ If you like this project, please consider giving it a star!