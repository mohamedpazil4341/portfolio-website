# 🚀 Personal Portfolio Website

A full-stack personal portfolio built with **Node.js**, **Express.js**, and **MongoDB** featuring a stunning glassmorphism dark-mode design.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=flat&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)

## ✨ Features

- **Hero Section** — Animated particle background with typing effect
- **About Section** — Bio with animated stat counters
- **Skills Section** — Animated progress bars grouped by category
- **Projects Section** — Filterable project grid loaded from MongoDB
- **Contact Form** — Messages saved to database
- **Admin Panel** — Full CRUD for projects and message management
- **Responsive** — Mobile-first design with glassmorphism aesthetic
- **REST API** — Complete CRUD endpoints with rate limiting and validation

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose ODM) |
| Security | Helmet, CORS, Rate Limiting |
| Deployment | Render.com |

## 📦 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas) free tier)

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd protfolio_internship_project
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
# Edit .env with your MongoDB URI and admin key
```

### 3. Seed Database (Optional)
```bash
npm run seed
```

### 4. Start Development Server
```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

## 📡 API Endpoints

### Projects
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/projects` | Public | List all projects |
| GET | `/api/projects/:id` | Public | Get single project |
| POST | `/api/projects` | Admin | Create project |
| PUT | `/api/projects/:id` | Admin | Update project |
| DELETE | `/api/projects/:id` | Admin | Delete project |

### Messages
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/messages` | Public | Submit contact form |
| GET | `/api/messages` | Admin | List all messages |
| PUT | `/api/messages/:id/read` | Admin | Mark as read |
| DELETE | `/api/messages/:id` | Admin | Delete message |

**Admin Authentication:** Include `x-admin-key` header with your admin key.

## 🚀 Deployment (Render)

1. Push code to GitHub
2. Create a [Render](https://render.com) account
3. New → Web Service → connect your GitHub repo
4. Set environment variables: `MONGO_URI`, `ADMIN_KEY`, `NODE_ENV=production`
5. Deploy!

The included `render.yaml` handles the rest automatically.

## 📁 Project Structure

```
├── server/
│   ├── config/db.js          # MongoDB connection
│   ├── models/               # Mongoose schemas
│   ├── routes/               # API route handlers
│   ├── middleware/auth.js     # Admin authentication
│   └── server.js             # Express entry point
├── public/
│   ├── index.html            # Portfolio page
│   ├── admin.html            # Admin dashboard
│   ├── css/                  # Stylesheets
│   ├── js/                   # Frontend JavaScript
│   └── assets/               # Images & SVGs
├── seed.js                   # Database seeder
├── render.yaml               # Deployment config
└── package.json
```

## 📝 License

MIT © Mohamed Pazil
