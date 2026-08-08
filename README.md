# HalluciCheck — AI Hallucination Detection System

HalluciCheck is an AI-powered web application that analyzes text, extracts factual claims, verifies them using external sources, and identifies potentially hallucinated or unsupported information.

The project consists of:

* **Frontend:** Next.js + React + TypeScript
* **Backend:** FastAPI + Python
* **LLM:** Groq
* **Web Search / Verification:** Tavily
* **API Communication:** Axios

---

## 1. Project Structure

```text
HalluciCheck/
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── models/
│   │   └── main.py
│   │
│   ├── requirements.txt
│   ├── .env
│   └── ...
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   └── ...
│   │
│   ├── package.json
│   └── ...
│
└── README.md
```

---

# 2. Prerequisites

Install the following before running the project:

### Required

* Git
* Python 3.10+
* Node.js 18+
* npm

Check installations:

```bash
git --version
python --version
node -v
npm -v
```

If these commands return versions, you are ready.

---

# 3. Clone the Repository

Clone the repository:

```bash
git clone <REPOSITORY_URL>
```

Enter the project:

```bash
cd HalluciCheck
```

If you already cloned the repository earlier, simply get the latest changes:

```bash
git pull origin main
```

---

# 4. Backend Setup

Open a terminal inside the project.

Move into the backend:

```bash
cd backend
```

## Create a virtual environment

Windows:

```powershell
python -m venv .venv
```

Activate it:

```powershell
.venv\Scripts\activate
```

You should see something similar to:

```text
(.venv)
```

at the beginning of your terminal.

---

# 5. Install Backend Dependencies

With the virtual environment activated:

```powershell
pip install -r requirements.txt
```

Wait until installation completes.

---

# 6. Backend Environment Variables

Create a file:

```text
backend/.env
```

Add the required API keys.

Example:

```env
GROQ_API_KEY=your_groq_api_key
TAVILY_API_KEY=your_tavily_api_key

ENVIRONMENT=development

PORT=8000

LLM_PROVIDER=groq
LLM_MODEL=llama-3.3-70b-versatile
```

### Important

Do **not** commit your `.env` file to GitHub.

Never share API keys publicly.

Each team member should use their own API keys.

---

# 7. Run the Backend

Make sure you are inside:

```text
HalluciCheck/backend
```

and your virtual environment is activated.

Run:

```powershell
uvicorn app.main:app --reload --port 8000
```

You should see:

```text
Uvicorn running on http://127.0.0.1:8000
```

The backend API is now running.

Keep this terminal open.

---

# 8. Test the Backend

Open your browser and visit:

```text
http://127.0.0.1:8000/docs
```

You should see the FastAPI Swagger documentation.

The main analysis endpoint is:

```text
POST /analyze
```

---

# 9. Frontend Setup

Open a **second terminal**.

Go to the project root:

```powershell
cd HalluciCheck
```

Then:

```powershell
cd frontend
```

Install frontend dependencies:

```powershell
npm install
```

---

# 10. Start the Frontend

Run:

```powershell
npm run dev
```

The frontend should start on:

```text
http://localhost:4028
```

Open that address in your browser.

---

# 11. Running the Complete Application

You need **two terminals** running at the same time.

### Terminal 1 — Backend

```powershell
cd HalluciCheck\backend
.venv\Scripts\activate
uvicorn app.main:app --reload --port 8000
```

Backend:

```text
http://127.0.0.1:8000
```

### Terminal 2 — Frontend

```powershell
cd HalluciCheck\frontend
npm run dev
```

Frontend:

```text
http://localhost:4028
```

Both must be running for analysis to work.

---

# 12. Application Flow

The basic flow is:

```text
User enters text
        ↓
Frontend
        ↓
POST /analyze
        ↓
FastAPI Backend
        ↓
Claim Extraction
        ↓
Groq LLM
        ↓
Tavily Web Search
        ↓
Claim Verification
        ↓
Analysis Result
        ↓
Frontend Results Page
```

The backend returns information such as:

```json
{
  "success": true,
  "message": "Analysis completed successfully",
  "risk": {
    "score": 36,
    "level": "High"
  },
  "total_claims": 11,
  "false_claims": 4,
  "claims": []
}
```

The frontend uses this response to display:

* Hallucination rate
* Risk level
* Total claims
* False claims
* Verified claims
* Verification summary
* Individual claims
* Confidence scores
* Sources and explanations

---

# 13. API Endpoint

### Analyze Text

```text
POST http://127.0.0.1:8000/analyze
```

Request:

```json
{
  "text": "Your text to analyze goes here."
}
```

The frontend sends the request using Axios.

---

# 14. Important Development Rule

Before starting development, always get the latest code:

```powershell
git checkout main
git pull origin main
```

Do **not** directly overwrite another member's work.

For feature development, preferably create your own branch:

```powershell
git checkout -b feature/your-feature-name
```

Example:

```powershell
git checkout -b feature/improve-results-page
```

After completing your work:

```powershell
git add .
git commit -m "Improve results page"
git push origin feature/improve-results-page
```

Then create a Pull Request to `main`.

---

# 15. Do Not Commit These Files

Never push:

```text
.env
.venv/
node_modules/
__pycache__/
.next/
```

These should be included in `.gitignore`.

Especially:

```text
.env
```

because it contains API keys.

---

# 16. Common Problems

## Problem: `npm is not recognized`

Node.js is not installed or is not available in PATH.

Install Node.js and restart the terminal.

Check:

```powershell
node -v
npm -v
```

---

## Problem: `ModuleNotFoundError: No module named 'groq'`

Activate the backend virtual environment:

```powershell
cd backend
.venv\Scripts\activate
```

Then:

```powershell
pip install -r requirements.txt
```

---

## Problem: Frontend says "Backend connection failed"

First make sure the backend is running:

```powershell
uvicorn app.main:app --reload --port 8000
```

Then check:

```text
http://127.0.0.1:8000/docs
```

If Swagger opens, the backend is running.

---

## Problem: `OPTIONS /analyze 405` or `400`

This usually indicates a CORS configuration problem.

Make sure the FastAPI backend allows the frontend origin.

The frontend currently runs on:

```text
http://localhost:4028
```

Therefore the backend CORS configuration should allow that origin.

---

## Problem: Results page stays on `Loading...`

Check the browser console.

The frontend stores the analysis response in:

```text
localStorage
```

under:

```text
analysisResult
```

The results page then reads this stored response.

Make sure the `/analyze` request successfully returns a response before navigating to the results page.

---

## Problem: API request returns `400`

Check the backend terminal.

Look for the request log and traceback.

Also verify that the frontend is sending:

```json
{
  "text": "..."
}
```

to:

```text
POST /analyze
```

---

# 17. Development Workflow

Recommended workflow for team members:

```text
1. Pull latest main
       ↓
2. Create your own branch
       ↓
3. Make changes
       ↓
4. Test frontend
       ↓
5. Test backend
       ↓
6. Test frontend + backend together
       ↓
7. Commit changes
       ↓
8. Push branch
       ↓
9. Create Pull Request
       ↓
10. Merge into main
```

---

# 18. Quick Start

Once everything has already been installed, use these commands.

### Backend

```powershell
cd HalluciCheck\backend
.venv\Scripts\activate
uvicorn app.main:app --reload --port 8000
```

### Frontend

Open another terminal:

```powershell
cd HalluciCheck\frontend
npm run dev
```

Then open:

```text
http://localhost:4028
```

---

# 19. Team Reminder

The repository contains the application code, but each developer's machine needs its own:

* Python environment
* Node.js dependencies
* `.env` file
* API keys

Do not copy another developer's API keys.

If you encounter an error, first check:

1. Is the backend running?
2. Is the frontend running?
3. Is the virtual environment activated?
4. Does `http://127.0.0.1:8000/docs` open?
5. Are the required API keys present?
6. Did you pull the latest `main`?

---

## HalluciCheck

**Frontend:** Next.js + React + TypeScript

**Backend:** FastAPI + Python

**LLM:** Groq

**Search:** Tavily

**Purpose:** Detect and verify potentially hallucinated claims in AI-generated or user-provided text.
