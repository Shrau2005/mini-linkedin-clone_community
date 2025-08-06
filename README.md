# 🌐 LinkedIn-like Community Platform

A **full-stack LinkedIn-inspired community platform** built with **React.js**, **Node.js**, **Express.js**, and **MongoDB**. It allows users to create profiles, share posts, interact via likes/comments, and view others' profiles — just like a mini LinkedIn.

---

## 🚀 Features

### 🔐 Authentication
- User registration with email/password
- Login/Logout
- JWT-based authentication
- Protected routes

### 👤 User Profile
- View/edit profile (name, bio, image placeholder)
- View other users' profiles
- "Member since" display

### 📝 Posts & Interaction
- Create, read, and delete posts
- Like/unlike posts
- Add/delete comments
- Real-time post feed with interaction

### 🌍 Social Features
- Public post feed
- Profile linking
- Responsive UI/UX

---

## 🛠️ Tech Stack

### Frontend
- React.js (Hooks + Context API)
- Axios (API requests)
- React Router (Routing)
- React Toastify (Notifications)
- React Icons
- CSS3

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT + bcrypt.js
- express-validator
- CORS

---

## ⚙️ Prerequisites

Make sure you have the following installed:

- Node.js (v14+)
- npm (v6+)
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

---

## 📁 Installation & Setup

### 1️⃣ Clone the Repo

```bash
git clone https://github.com/Shrau2005/mini-linkedin-clone_community.git
cd mini-linkedin-clone_community
```

---

### 2️⃣ Install Dependencies

```bash
# Root (if package.json exists)
npm install

# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

---

### 3️⃣ Environment Configuration

#### 🔒 Backend `.env`

Create `backend/.env` and add:

```env
MONGODB_URI=your-mongodb-uri
JWT_SECRET=your-super-secret-key
PORT=5000
```

#### 🌐 Frontend `.env`

Create `frontend/.env` and add:

```env
REACT_APP_API_URL=https://your-deployed-backend-url.com
```

**Note:** Don't upload `.env` files to GitHub — ensure they’re in `.gitignore`.

---

### 4️⃣ Run the App

#### 🧪 Development Mode

```bash
# From root
npm run dev
```

#### ▶️ Start Separately

```bash
# Backend only
cd backend
npm run server

# Frontend only
cd ../frontend
npm start
```

---

## 🌍 Live Demo

🔗 GitHub Repo: [mini-linkedin-clone_community](https://github.com/Shrau2005/mini-linkedin-clone_community)  
🌐 Frontend Live: https://your-frontend.vercel.app  
🔗 Backend Live: https://your-backend.onrender.com

> Replace with your actual Vercel / Render links.

---

## 📱 Demo User Credentials

### Demo User 1
```
Email: demo1@example.com
Password: password123
```

### Demo User 2
```
Email: demo2@example.com
Password: password123
```

---

## 🔧 API Endpoints

### Auth Routes
- `POST /api/auth/register` – Register new user
- `POST /api/auth/login` – Login
- `GET /api/auth/me` – Current user info (auth)

### User Routes
- `GET /api/users/profile/:id` – View profile
- `PUT /api/users/profile` – Update profile (auth)
- `GET /api/users/posts/:id` – Get user's posts

### Post Routes
- `GET /api/posts` – Get all posts
- `POST /api/posts` – Create post (auth)
- `GET /api/posts/:id` – Get single post
- `DELETE /api/posts/:id` – Delete post (auth)
- `PUT /api/posts/like/:id` – Like/unlike (auth)
- `POST /api/posts/comment/:id` – Add comment
- `DELETE /api/posts/comment/:id/:comment_id` – Delete comment (auth)

---

## 🚀 Deployment Instructions

### 🖥️ Frontend (Vercel / Netlify)
```bash
cd frontend
npm run build
```

- Deploy using [Vercel](https://vercel.com) or Netlify
- Set `REACT_APP_API_URL` in environment settings

### 🌐 Backend (Render / Railway)
- Deploy `backend/` folder to [Render](https://render.com) or [Railway](https://railway.app)
- Set all `.env` variables
- Enable GitHub auto-deploy if needed

### 🛢️ MongoDB (Atlas)
- Use [MongoDB Atlas](https://cloud.mongodb.com/)
- Replace your `MONGODB_URI` in `.env`

---

## 🛡️ Security

- JWT token authentication
- bcrypt password hashing
- Input validation
- CORS enabled
- Route-based protection

---

## 📱 Responsive Design

The app supports:
- ✅ Desktop
- ✅ Tablets
- ✅ Mobile phones

---

## 🎨 UI/UX Highlights

- Clean and minimal UI
- Responsive layout
- LinkedIn-style design
- Toast notifications
- Loading states

---

## 🤝 Contributing

1. Fork this repo
2. Create a new branch: `git checkout -b feature/your-feature`
3. Make changes and commit: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📧 Contact

**Author:** Shrawani   
🔗 GitHub: [github.com/Shrau2005](https://github.com/Shrau2005)

---
