# BriefReady 🚀
### Turn client messages into clear, actionable project briefs.

BriefReady is an AI-powered project brief generator designed for freelancers, independent developers, and small teams. It transforms unstructured client requests into organized, professional project briefs, helping users understand project requirements before starting the actual work.
- Live Website: https://brief-ready-6womnscu3-pixel-witch1.vercel.app/
- GitHub Repository: https://github.com/muleyshreya09-hue/BriefReady
## 💡 The Problem

Freelancers often receive client requirements through informal messages, emails, or conversations. These requests may contain vague expectations, incomplete information, and unclear deliverables, leading to misunderstandings and project delays.

## ✨ Our Solution

BriefReady uses AI to analyse client requests and convert them into structured project briefs. It identifies what the client has clearly stated, what needs clarification, and what information is still missing.

## 🌟 Key Features

- **Project Summary:** Generates a clear overview of the client's requirements.
- **Confirmed Requirements:** Identifies details explicitly mentioned by the client.
- **Unclear Requirements:** Highlights vague expectations that need clarification.
- **Missing Information:** Identifies important details that the client has not provided.
- **Deliverables Checklist:** Organizes the expected project outputs.
- **Client Questions:** Generates relevant questions freelancers can ask before beginning the project.
- **AI-Powered Analysis:** Uses Google Gemini to analyse client messages and generate structured results.

## 🛠️ Tech Stack

| Component | Technology |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Styling | CSS |
| Icons | Lucide React |
| Backend | Python, FastAPI |
| AI Integration | Google Gemini API |
| Data Validation | Pydantic |
| Deployment | Vercel and Render |

## 🏗️ Project Structure

```text
BriefReady/
│
├── BriefReady_Frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
└── BriefReady_Backend/
    ├── main.py
    ├── requirements.txt
    └── .gitignore
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/muleyshreya09-hue/BriefReady.git
cd BriefReady
```

### 2. Backend Setup

```bash
cd BriefReady_Backend
python -m venv venv
```

Activate the virtual environment:

**Windows:**
```powershell
venv\Scripts\activate
```

**macOS/Linux:**
```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside `BriefReady_Backend`:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
uvicorn main:app --reload
```

Backend URL: `http://127.0.0.1:8000`

API documentation: `http://127.0.0.1:8000/docs`

### 3. Frontend Setup

Open another terminal:

```bash
cd BriefReady_Frontend
npm install
```

Create a `.env` file inside `BriefReady_Frontend`:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 🔌 API Endpoint

**POST** `/api/analyze`

Accepts a client request and returns a structured project analysis containing:

- Project summary
- Confirmed requirements
- Unclear requirements
- Missing information
- Deliverables
- Client questions

**GET** `/api/health`

Checks the backend service status.

## 🌐 Live Application

[Visit BriefReady](https://brief-ready-owtflzznh-pixel-witch1.vercel.app/)

## 🔐 Environment Variables

| Variable | Purpose |
|---|---|
| `GEMINI_API_KEY` | Authenticates requests to the Gemini API |
| `VITE_API_URL` | Connects the frontend to the backend |

**Important:** Never upload API keys, passwords, or actual `.env` files to GitHub. Configure secrets through your hosting provider's environment settings.

## 🎯 Project Vision

BriefReady aims to make project planning easier and more transparent by helping freelancers understand client expectations, identify missing details, and establish clearer communication before starting a project.

## 👩‍💻 Created By

**Shreya Muley**

*BriefReady — Clearer requirements. Better projects.*
