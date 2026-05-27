# 🤖 AI Resume Analyzer & Job Match Assistant

A full-stack MERN application that uses the OpenAI API to compare your resume against a job description and returns an AI-powered match score, missing skills, and improvement suggestions.

## Features
- Paste resume + job description and get instant AI analysis
- Match score out of 100
- List of missing skills
- Actionable improvement suggestions
- History of past analyses saved in MongoDB

## Tech Stack
- **Frontend:** React.js
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **AI:** OpenAI GPT-3.5 Turbo

## Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/amadhurg0103/ai-resume-analyzer.git
cd ai-resume-analyzer
```

### 2. Setup Backend
```bash
cd backend
npm install
cp .env.example .env
# Open .env and add your OpenAI API key and MongoDB URI
node server.js
```

### 3. Setup Frontend
```bash
cd ../frontend
npm install
npm start
```

### 4. Open in browser
Go to: http://localhost:3000

## Environment Variables (backend/.env)
```
OPENAI_API_KEY=your_openai_api_key
PORT=5000
MONGO_URI=mongodb://localhost:27017/ai-resume-analyzer
```

## Screenshots
_Add screenshots after running the project_
