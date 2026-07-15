# Blog-app - Full-Stack Blog Application

blog-app is a responsive, full-stack blogging web application built using the MERN stack (MongoDB, Express, React, Node.js). The application features secure JWT authentication, dynamic routing, a public feed for reading articles, and a private workflow allowing verified users to compose and publish new articles.

✨ Features

- Secure Authentication: User registration and login powered by JWT (JSON Web Tokens) and password hashing via `bcryptjs`.
- Protected Content Creation: Anyone can read posts, but only authenticated users have access to create new blog posts.
- Dynamic Post Discovery: Dedicated reading views using React Router dynamic parameters (`/blogs/:id`).
- Data Persistence: Robust MongoDB integration via Mongoose schemas with automated timestamps (`createdAt`, `updatedAt`).
- Responsive UI/UX: Clean, scannable layout built using Tailwind CSS that works beautifully across desktop, tablet, and mobile displays.

🛠️ Tech Stack

# Frontend
- Framework: React (Vite)
- Routing: React Router DOM (v6)
- State Management: React Context API
- HTTP Client: Axios
- Styling: Tailwind CSS

# Backend & Database
- Runtime: Node.js
- Framework: Express.js
- Database: MongoDB (Mongoose ORM)
- Security: JWT & Bcryptjs

📂 Project Architecture

```text
blog-app/
├── server/               # Backend API Engine
│   ├── config/           # Database Connection
│   ├── middleware/       # JWT Auth Gateguards
│   ├── models/           # Mongoose Schemas (User, Post)
│   ├── controllers/      # Route Logic Handles
│   ├── routes/           # API Endpoint Mapping
│   └── server.js         # Core Entry Point
└── client/               # Frontend User Interface
    ├── src/
    │   ├── components/   # Shared Layout Elements (Navbar, Cards)
    │   ├── context/      # Auth Global State
    │   ├── pages/        # Route Views (Home, Login, Details...)
    │   └── main.jsx      # DOM App Bootstrapper
    └── index.html        # HTML Entry Matrix

🚀 Setup & Installation

Follow these steps to get the project running locally on your machine.

# Prerequisites

* [Node.js](https://nodejs.org/) installed
* [MongoDB](https://www.mongodb.com/try/download/community) installed and running locally

1. Clone the Repository

```bash
https://github.com/Tabish-kn/Blog-app.git
cd Blog-app

```

2. Configure Environment Variables
You need to set up local environment configurations for both directories.

For the Backend (`server/.env`):
Create a file named `.env` inside the `server/` directory:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/blogapp
JWT_SECRET=your_super_secret_unpredictable_string

```
For the Frontend (`client/.env`):
Create a file named `.env` inside the `client/` directory:

```env
VITE_API_URL=http://localhost:5000

```

3. Install Dependencies & Run the Project

You will need two terminal windows open simultaneously:

Terminal 1: Spin up Backend Services
```bash
cd server
npm install
npm start

```

*Expected console output:* ```text
Server running on port 5000
MongoDB Connected Successfully

```

Terminal 2: Spin up Frontend Interface
```bash
cd client
npm install
npm run dev

```

*Expected console output will provide a local URL, typically:* `http://localhost:5173`
