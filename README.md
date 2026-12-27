# CloudWise — Cloud Service Model & Cost Advisor

Starter project for Cloud Hackathon 2026, Problem 2.

## Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB Atlas (used for saved scenarios)
- Charts: Recharts

## Requirements
- Node.js 20+
- npm
- MongoDB Atlas connection string (only needed for saving scenarios)

## Run locally

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```
Backend runs at `http://localhost:5000`.

### 2. Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite (usually `http://localhost:5173`).

## Configuration
All hackathon system parameters and fictional rate-card values are in:
`backend/config/constants.js`

## API
- `GET /health`
- `POST /api/estimate`
- `GET /api/scenarios`
- `POST /api/scenarios`
- `GET /api/scenarios/:id`
- `GET /api/scenarios/compare?first=id1&second=id2`

## Important
This is a runnable starter scaffold, not a finished hackathon submission. Verify calculations against the problem statement, complete the UI and scenario workflow, test edge cases, and be able to explain every part of the code. Do not commit `.env` or credentials.
