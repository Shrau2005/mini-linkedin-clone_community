# LinkedIn-like Community Platform

A full-stack LinkedIn-like community platform built with React.js, Node.js, Express.js, and MongoDB. This platform allows users to create profiles, share posts, like and comment on posts, and connect with other users.

## 🚀 Features

### Core Features
- **User Authentication**
  - User registration with email and password
  - User login/logout functionality
  - JWT token-based authentication
  - Protected routes

- **User Profiles**
  - Editable profile with name, email, and bio
  - Profile picture support (placeholder)
  - View other users' profiles
  - Member since information

- **Post Management**
  - Create, read, and delete posts
  - Like/unlike posts
  - Add comments to posts
  - Delete comments (author only)
  - Real-time post feed

- **Social Features**
  - Public post feed with author information
  - Like and comment system
  - User profile pages
  - Responsive design

### Technical Features
- **Frontend**: React.js with modern hooks and context API
- **Backend**: Node.js with Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT tokens with bcrypt password hashing
- **UI/UX**: Modern, responsive design with LinkedIn-inspired styling
- **Real-time**: Toast notifications for user feedback

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Icons** - Icon library
- **React Toastify** - Toast notifications
- **CSS3** - Styling with modern design

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **express-validator** - Input validation
- **cors** - Cross-origin resource sharing

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** (v6 or higher)
- **MongoDB** (local installation or MongoDB Atlas account)

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd linkedin-community-platform
```

### 2. Install Dependencies
```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Return to root directory
cd ..
```

### 3. Environment Configuration

Create a `.env` file in the `backend` directory:
```env
MONGODB_URI=mongodb://localhost:27017/linkedin-community
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
```

**Note**: For production, use MongoDB Atlas or another cloud MongoDB service and change the JWT_SECRET to a secure random string.

### 4. Start the Application

#### Development Mode (Both Frontend and Backend)
```bash
npm run dev
```

#### Start Backend Only
```bash
npm run server
```

#### Start Frontend Only
```bash
npm run client
```

### 5. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 📱 Usage

### For Users

1. **Registration**: Create a new account with your name, email, and password
2. **Login**: Sign in with your credentials
3. **Create Posts**: Share your thoughts and updates
4. **Interact**: Like and comment on posts from other users
5. **Profile Management**: Edit your profile information
6. **Explore**: View other users' profiles and posts

### Demo Accounts

You can create your own accounts or use these demo credentials:

**Demo User 1:**
- Email: demo1@example.com
- Password: password123

**Demo User 2:**
- Email: demo2@example.com
- Password: password123

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create a new post (protected)
- `GET /api/posts/:id` - Get post by ID
- `DELETE /api/posts/:id` - Delete post (protected, author only)
- `PUT /api/posts/like/:id` - Like/unlike post (protected)
- `POST /api/posts/comment/:id` - Add comment (protected)
- `DELETE /api/posts/comment/:id/:comment_id` - Delete comment (protected, author only)

### Users
- `GET /api/users/profile/:id` - Get user profile
- `GET /api/users/posts/:id` - Get user's posts
- `PUT /api/users/profile` - Update profile (protected)

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Deploy to Vercel:
```bash
npm install -g vercel
vercel
```

3. Deploy to Netlify:
   - Connect your GitHub repository
   - Set build command: `npm run build`
   - Set publish directory: `build`

### Backend Deployment (Render/Railway)

1. Set environment variables in your hosting platform
2. Deploy the backend directory
3. Update the frontend API base URL to point to your deployed backend

### Database Deployment (MongoDB Atlas)

1. Create a MongoDB Atlas account
2. Create a new cluster
3. Get your connection string
4. Update the `MONGODB_URI` in your backend environment variables

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- CORS configuration
- Protected routes
- User authorization checks

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🎨 UI/UX Features

- LinkedIn-inspired design
- Modern card-based layout
- Smooth animations and transitions
- Toast notifications for user feedback
- Loading states and error handling
- Intuitive navigation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**CIAAN Cyber Tech Candidate**
- Email: ciaancybertech@gmail.com
- Company: CIAAN Cyber Tech Pvt Ltd

## 🆘 Support

If you encounter any issues or have questions:

1. Check the console for error messages
2. Ensure MongoDB is running
3. Verify all environment variables are set correctly
4. Check that all dependencies are installed

For additional support, contact:
- Email: ciaancybertech@gmail.com
- Email: hr@ciaancybertech.com

---

**Note**: This is a demo project created for the CIAAN Cyber Tech Full Stack Development Internship application. The application demonstrates modern web development practices and full-stack implementation skills. 