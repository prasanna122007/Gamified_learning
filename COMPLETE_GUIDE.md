# 🎮 Gamified Learning Platform - Complete Setup Guide

## 🚀 Quick Start

### 1. Install MongoDB
Download and install MongoDB from: https://www.mongodb.com/try/download/community
Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

### 2. Install Dependencies

**Frontend:**
```bash
npm install
```

**Backend:**
```bash
cd server
npm install
```

### 3. Seed Database with Sample Data
```bash
cd server
npm run seed
```

### 4. Start Backend Server
```bash
cd server
npm run dev
```
✅ Backend runs on: http://localhost:5000

### 5. Start Frontend (New Terminal)
```bash
npm run dev
```
✅ Frontend runs on: http://localhost:5173

---

## 🎯 Features

### ✅ Authentication (Duolingo-style)
- Beautiful login/signup page
- User profiles with XP, levels, streaks
- Persistent sessions

### ✅ State Board Syllabus
- CBSE & State Board content
- Multiple subjects (Math, Science, English)
- Chapter-wise organization
- API: `GET /api/syllabus?board=CBSE&grade=10&subject=Mathematics`

### ✅ Interactive Quizzes
- Multiple choice questions
- Instant feedback with explanations
- XP rewards for correct answers
- Progress tracking
- API: `GET /api/quiz?subject=Mathematics&chapter=Real Numbers`

### ✅ AI Chatbot (Working!)
- Real AI responses using Hugging Face API
- Chat history saved to database
- Beautiful chat interface
- API: `POST /api/ai/message`

### ✅ Gamification
- XP points and levels
- Gems and hearts system
- Streak tracking
- Leaderboard

---

## 📡 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/profile/:id` - Get user profile
- `PUT /api/auth/update/:id` - Update profile

### Syllabus
- `GET /api/syllabus` - Get all syllabus
- `GET /api/syllabus?board=CBSE&grade=10` - Filter by board/grade
- `POST /api/syllabus` - Add new syllabus

### Quiz
- `GET /api/quiz` - Get all quizzes
- `GET /api/quiz?subject=Math&chapter=Algebra` - Filter quizzes
- `POST /api/quiz` - Create quiz
- `POST /api/quiz/submit` - Submit quiz answers
- `GET /api/quiz/progress/:userId` - Get user progress

### AI Chat
- `POST /api/ai/message` - Send message to AI
- `GET /api/ai/history/:userId` - Get chat history
- `DELETE /api/ai/clear/:userId` - Clear chat history

---

## 🎨 Pages

1. **Login/Signup** - Duolingo-inspired authentication
2. **Dashboard** - Overview of progress and stats
3. **Subjects** - Browse state board syllabus
4. **Quiz** - Take interactive quizzes
5. **AI Chat** - Chat with AI tutor
6. **Profile** - View stats, XP, level
7. **Leaderboard** - Compare with others

---

## 🤖 AI Chatbot Setup

The AI uses Hugging Face's free API. For better responses:

1. Get free API key: https://huggingface.co/settings/tokens
2. Update `server/.env`:
```
HUGGINGFACE_API_KEY=your_key_here
```

---

## 🗄️ Database Collections

- **auths** - User accounts
- **syllabuses** - Course content
- **quizzes** - Quiz questions
- **progresses** - User quiz results
- **chats** - AI chat history

---

## 🛠️ Tech Stack

**Frontend:**
- React 19 + TypeScript
- Vite
- TailwindCSS
- React Router
- Lucide Icons

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- Hugging Face API (AI)

---

## 📝 Sample Login

After seeding, create an account or use:
- Email: test@example.com
- Password: test123

---

## 🎮 How to Use

1. **Sign up** with your details
2. **Browse subjects** from state board syllabus
3. **Take quizzes** to earn XP and level up
4. **Chat with AI** for help with studies
5. **Track progress** on your profile
6. **Compete** on the leaderboard

---

## 🐛 Troubleshooting

**MongoDB not connecting?**
- Make sure MongoDB is running
- Check connection string in `server/.env`

**AI not responding?**
- Check internet connection
- Verify Hugging Face API key
- API has rate limits on free tier

**Port already in use?**
- Change PORT in `server/.env`
- Update API URLs in frontend components

---

## 📦 Project Structure

```
gamified/
├── src/                    # Frontend
│   ├── components/         # React components
│   ├── pages/             # Page components
│   └── lib/               # Utilities
├── server/                # Backend
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   └── server.js          # Express app
└── README.md
```

---

## 🚀 Deployment

**Frontend:** Vercel, Netlify
**Backend:** Render, Railway, Heroku
**Database:** MongoDB Atlas

---

Enjoy learning! 🎓✨
