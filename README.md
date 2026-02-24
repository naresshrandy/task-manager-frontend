# 🌈 Task Manager — Full Stack App

A full stack Task Manager application built with **FastAPI** (Python) backend and **React** frontend, featuring JWT authentication and full CRUD operations.

---

## 🚀 Live Demo

- **Frontend:** https://task-manager-frontend.onrender.com
- **Backend API:** https://task-manager-api-8c04.onrender.com
- **API Docs:** https://task-manager-api-8c04.onrender.com/docs

---

## 📸 Features

- ✅ User Signup & Login
- ✅ JWT Authentication (protected routes)
- ✅ Create, Read, Update, Delete tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Each user only sees their own tasks
- ✅ Colorful, responsive UI
- ✅ Live deployed on Render

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| Python | Programming language |
| FastAPI | REST API framework |
| SQLite | Database |
| SQLAlchemy | ORM (database connection) |
| Pydantic | Data validation |
| JWT (python-jose) | Authentication tokens |
| Passlib + bcrypt | Password hashing |
| Uvicorn | ASGI server |

### Frontend
| Technology | Purpose |
|---|---|
| React | UI framework |
| Axios | HTTP requests to API |
| CSS | Styling |

---

## 📁 Project Structure

```
task-manager-api/          ← Backend
├── app/
│   ├── main.py            ← API endpoints
│   ├── database.py        ← Database connection
│   ├── models.py          ← Database table structure
│   ├── schemas.py         ← Request/response validation
│   └── auth.py            ← JWT authentication logic
├── requirements.txt
└── Procfile

task-manager-frontend/     ← Frontend
├── src/
│   ├── App.js             ← Main React component
│   ├── App.css            ← Styles
│   ├── api.js             ← API calls
│   └── index.js           ← Entry point
└── package.json
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| POST | `/signup` | Create new user account | ❌ |
| POST | `/login` | Login and get JWT token | ❌ |
| GET | `/tasks` | Get all your tasks | ✅ |
| POST | `/tasks` | Create a new task | ✅ |
| GET | `/tasks/{id}` | Get a specific task | ✅ |
| PUT | `/tasks/{id}` | Update a task | ✅ |
| DELETE | `/tasks/{id}` | Delete a task | ✅ |

---

## ⚙️ Run Locally

### Backend

```bash
# Clone the repo
git clone https://github.com/naresshrandy/task-manager-api.git
cd task-manager-api

# Create virtual environment
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux

# Install dependencies
pip install -r requirements.txt

# Create .env file
echo SECRET_KEY=your-secret-key > .env

# Run the server
uvicorn app.main:app --reload
```

API will be live at: `http://127.0.0.1:8000`
Interactive docs at: `http://127.0.0.1:8000/docs`

---

### Frontend

```bash
# Clone the repo
git clone https://github.com/naresshrandy/task-manager-frontend.git
cd task-manager-frontend

# Install dependencies
npm install

# Start the app
npm start
```

App will be live at: `http://localhost:3000`

---

## 🔐 Authentication Flow

```
1. User signs up → password hashed with bcrypt → saved to database
2. User logs in → credentials verified → JWT token returned
3. User sends token with every request (Authorization: Bearer <token>)
4. API verifies token → allows or blocks access
5. Token expires after 30 minutes → user logs in again
```

---

## 🌍 Deployment

Both apps are deployed on **Render** for free:

- Backend deployed as a **Web Service** (Python)
- Frontend deployed as a **Static Site** (React)

---

## 📚 What I Learned

- Building REST APIs with FastAPI
- Database design with SQLAlchemy + SQLite
- JWT authentication and password hashing
- React hooks (useState, useEffect)
- Connecting frontend to backend with Axios
- CORS configuration
- Deploying full stack apps to the cloud

---

## 👨‍💻 Author

Built by **naresshrandy** — learning full stack development one project at a time! 🚀
