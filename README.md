# 🚨 RoadSoS AI – Golden 5-Minute Emergency Copilot

An AI-powered road accident emergency assistant that helps citizens make correct decisions during the first five minutes after an accident, while generating anonymous road-safety intelligence for authorities.

---

## 🏗️ Project Structure

```
roadsos-ai/
├── frontend/          # React + Tailwind CSS
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Route pages
│   │   ├── services/     # API calls (Axios)
│   │   └── utils/        # Helper functions
│   ├── package.json
│   └── tailwind.config.js
├── backend/           # FastAPI (Python)
│   ├── app/
│   │   ├── main.py         # API routes
│   │   ├── database.py     # SQLAlchemy setup
│   │   ├── models.py       # DB models
│   │   └── gemini_service.py  # Gemini AI integration
│   ├── requirements.txt
│   └── Dockerfile
├── database/
│   └── schema.sql     # PostgreSQL schema + seed data
└── README.md
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- Python 3.11+
- PostgreSQL 14+
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

---

### 1. Database Setup

```bash
psql -U postgres
CREATE DATABASE roadsos_db;
\q

psql -U postgres -d roadsos_db -f database/schema.sql
```

---

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Configure environment
copy .env.example .env
# Edit .env with your DATABASE_URL and GEMINI_API_KEY

# Start server
uvicorn app.main:app --reload --port 8000
```

Backend runs at: http://localhost:8000
API docs at: http://localhost:8000/docs

---

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Configure environment
copy .env.example .env
# Edit .env: REACT_APP_API_URL=http://localhost:8000

# Start development server
npm start
```

Frontend runs at: http://localhost:3000

---

## 🔑 Environment Variables

### Backend (`backend/.env`)
| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `GEMINI_API_KEY` | Google Gemini API key |
| `ALLOWED_ORIGINS` | Comma-separated CORS origins |

### Frontend (`frontend/.env`)
| Variable | Description |
|---|---|
| `REACT_APP_API_URL` | Backend API base URL |

---

## 🚀 Deployment

### Frontend → Vercel

```bash
cd frontend
npm run build

# Or connect GitHub repo to Vercel
# Set environment variable: REACT_APP_API_URL=https://your-backend.onrender.com
```

### Backend → Render

1. Create a new **Web Service** on [Render](https://render.com)
2. Connect your GitHub repository
3. Set:
   - **Root Directory**: `backend`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. Add environment variables: `DATABASE_URL`, `GEMINI_API_KEY`, `ALLOWED_ORIGINS`

### Database → Render PostgreSQL

1. Create a **PostgreSQL** database on Render
2. Copy the **Internal Database URL** to your backend's `DATABASE_URL`
3. Run the schema: connect via psql and execute `database/schema.sql`

---

## 📱 Pages

| Route | Page |
|---|---|
| `/` | Home |
| `/report` | Report Accident |
| `/analysis` | AI Analysis |
| `/analysis/:id` | AI Analysis for specific report |
| `/guidance` | Emergency Guidance |
| `/services` | Emergency Services Map |
| `/sos` | SOS Generator |
| `/dashboard` | Analytics Dashboard |
| `/about` | About |

---

## 🤖 AI Analysis Response Format

```json
{
  "severity": "Critical",
  "confidence": 95,
  "risks": ["Head Injury", "Airway Obstruction"],
  "do_now": ["Call Ambulance", "Check Breathing", "Keep Airway Clear"],
  "avoid": ["Do Not Give Water", "Do Not Move Victim"],
  "recommended_facility": "Trauma Center"
}
```

---

## 📞 Emergency Numbers (India)

| Service | Number |
|---|---|
| National Emergency | 112 |
| Ambulance | 108 |
| Police | 100 |
| Fire Brigade | 101 |
| Road Accident Helpline | 1033 |

---

## 🛡️ Privacy

All reports are stored anonymously. No personal identification is required or collected.

---

## 📄 License

MIT License – Built for road safety.
