# CipherSQLStudio

A browser-based SQL learning platform where users can practice SQL queries against pre-configured assignments.

## Features

- SQL assignment listing
- Monaco SQL editor
- Query execution against PostgreSQL
- LLM-powered hint system
- Real-time result visualization
- Dark theme developer-friendly UI

## Tech Stack

Frontend:
- React
- Vite
- SCSS
- Monaco Editor

Backend:
- Node.js
- Express
- PostgreSQL

AI Integration:
- Groq LLM

## Setup

### Backend

cd backend  
npm install  
node src/server.js

### Frontend

npm install  
npm run dev

## Environment Variables

Create `.env`:

PORT=5000  
POSTGRES_USER=postgres  
POSTGRES_PASSWORD=yourpassword  
POSTGRES_DB=sqlstudio  
GROQ_API_KEY=your_key

## API Endpoints

POST /api/execute  
POST /api/hint