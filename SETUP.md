# MERN Stack Gamified Learning Platform with Offline AI Chatbot

## Installation & Setup

### 1. Install Frontend Dependencies
```bash
npm install
```

### 2. Install Backend Dependencies
```bash
cd server
npm install
cd ..
```

### 3. Install & Start MongoDB
Download MongoDB from: https://www.mongodb.com/try/download/community
Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

### 4. Start Backend Server
```bash
cd server
npm run dev
```
Backend runs on: http://localhost:5000

### 5. Start Frontend (in new terminal)
```bash
npm run dev
```
Frontend runs on: http://localhost:5173

## Features
- ✅ MERN Stack (MongoDB, Express, React, Node.js)
- ✅ Offline AI Chatbot using Transformers.js
- ✅ Chat history saved to MongoDB
- ✅ Works offline after first AI model load (~300MB)
- ✅ Gamified learning system
- ✅ Real-time progress tracking

## AI Chatbot
- Located at `/chat` route
- Uses LaMini-Flan-T5-783M model
- First load downloads model (~300MB)
- After download, works completely offline
- Responses generated in browser using Web Workers

## Tech Stack
**Frontend:**
- React 19 + TypeScript
- Vite
- TailwindCSS
- Transformers.js (Offline AI)
- Zustand (State Management)

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- REST API

## Environment Variables
Create `server/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gamified
```
