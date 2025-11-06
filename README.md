# 📱 React Native Todo App

A full-stack mobile task management application built with **React Native CLI** and **NestJS** backend, featuring secure JWT authentication and comprehensive task management capabilities.

> 📸 **[View all screenshots](Screenshots/)** to see the complete user experience from authentication to task management!

## 🎯 Features

### 🔐 Authentication
- User registration and login
- JWT access tokens (30min) + refresh tokens (7 days)
- Automatic token refresh
- Secure logout functionality

### ✅ Task Management
- Create, read, update, delete tasks
- Task priorities (Low, Medium, High, Critical)
- Deadline management with date picker
- Mark tasks as complete/incomplete
- Real-time task synchronization

### 🎨 User Interface
- Modern, clean design with intuitive navigation
- Priority color coding for visual organization
- Pull-to-refresh functionality
- Responsive forms with validation
- Loading states and error handling

## 🏗️ Architecture

```
┌─────────────────┐    HTTP/REST API    ┌─────────────────┐
│  React Native   │◄──────────────────►│   NestJS API    │
│   (Frontend)    │   JWT Auth + CRUD   │   (Backend)     │
│                 │                     │                 │
│ • Auth Screens  │                     │ • Auth Routes   │
│ • Task Screens  │                     │ • Task Routes   │
│ • Zustand Store │                     │ • JWT Service   │
│ • API Client    │                     │ • Guards        │
└─────────────────┘                     └─────────────────┘
                                                │
                                                ▼
                                        ┌─────────────────┐
                                        │    MongoDB      │
                                        │   (Database)    │
                                        └─────────────────┘
```

## 🛠️ Tech Stack

### Frontend (Mobile App)
- **React Native CLI** with TypeScript
- **React Navigation** for routing
- **Zustand** for state management
- **Axios** for HTTP requests with interceptors
- **React Native Date Picker** for scheduling
- **AsyncStorage** for secure token storage

### Backend (API Server)
- **Node.js** with **NestJS** framework
- **MongoDB** with **Mongoose** ODM
- **JWT** for authentication
- **bcrypt** for password hashing
- **class-validator** for input validation
- **CORS** enabled with credentials support

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Java JDK 17+
- Android Studio with SDK
- MongoDB (local or cloud)

### 1. Clone Repository
```bash
git clone https://github.com/YuvrajJais9257/MyToDoNativeApp.git
cd react-native-todo-app
```

### 2. Setup Backend
```bash
cd todo-backend
npm install

# Copy environment file and configure
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secrets

# Start backend server
npm run start:dev
```

### 3. Setup React Native App
```bash
cd ../TodoApp
npm install

# Start Metro bundler
npm start
```

### 4. Run on Android
```bash
# In new terminal
cd TodoApp
npx react-native run-android
```

## 📱 Demo Flow

### 🔐 Authentication ([Screenshots](Screenshots/))
1. **Register** ([signup.png](Screenshots/signup.png)): Create account with email/password validation
2. **Login** ([login.png](Screenshots/login.png)): Secure authentication with JWT tokens
3. **Logout** ([logout.png](Screenshots/logout.png)): Secure session termination with confirmation

### ✅ Task Management ([Screenshots](Screenshots/))
1. **View Tasks** ([homepage.png](Screenshots/homepage.png), [tasks.png](Screenshots/tasks.png)): Clean list with priority indicators
2. **Create Task** ([addNewTask.png](Screenshots/addNewTask.png)): Add title, description, priority, deadline
3. **Set Deadlines** ([setDeadline.png](Screenshots/setDeadline.png)): Interactive date picker
4. **Task Details** ([specifyTaskDetailsGrammarly.png](Screenshots/specifyTaskDetailsGrammarly.png)): Rich task information
5. **Complete Tasks** ([Completed tasks.png](Screenshots/Completed%20tasks.png)): Toggle completion status
6. **Delete Tasks** ([deleteTasks.png](Screenshots/deleteTasks.png)): Safe deletion with confirmation

### 🎨 UI/UX Features
- **Responsive Design**: Works in portrait and landscape ([homepage(landscape).png](Screenshots/homepage(landscape).png))
- **Form Validation** ([createTaskError.png](Screenshots/createTaskError.png)): Real-time input validation
- **Modern UI** ([tryOurStylus.png](Screenshots/tryOurStylus.png)): Clean, intuitive interface

## 🔧 Environment Variables

Create `todo-backend/.env` file:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_ACCESS_SECRET=your_access_token_secret
JWT_REFRESH_SECRET=your_refresh_token_secret
PORT=3000
NODE_ENV=development
```

## 📊 API Endpoints

### Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `POST /auth/refresh` - Token refresh
- `POST /auth/logout` - User logout

### Tasks
- `GET /tasks` - Get user tasks (with filtering/sorting)
- `POST /tasks` - Create new task
- `GET /tasks/:id` - Get specific task
- `PATCH /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task
- `PATCH /tasks/:id/toggle` - Toggle task completion

## 🧪 Testing

### Backend Tests
```bash
cd todo-backend
npm test
npm run test:e2e
```

### Frontend Tests
```bash
cd TodoApp
npm test
```

## 🔒 Security Features

- Password hashing with bcrypt (12 salt rounds)
- JWT tokens with secure expiration
- HTTP-only cookies for refresh tokens
- Input validation and sanitization
- CORS protection with credentials
- Protected API routes with guards

## 📱 Screenshots

### 🔐 Authentication Flow
<div align="center">
  <img src="Screenshots/login.png" width="250" alt="Login Screen"/>
  <img src="Screenshots/signup.png" width="250" alt="Registration Screen"/>
  <img src="Screenshots/logout.png" width="250" alt="Logout Confirmation"/>
</div>

### 📋 Task Management
<div align="center">
  <img src="Screenshots/homepage.png" width="250" alt="Task List - Portrait"/>
  <img src="Screenshots/tasks.png" width="250" alt="Task List with Items"/>
  <img src="Screenshots/Completed tasks.png" width="250" alt="Completed Tasks"/>
</div>

### ➕ Task Creation & Editing
<div align="center">
  <img src="Screenshots/addNewTask.png" width="250" alt="Add New Task"/>
  <img src="Screenshots/setDeadline.png" width="250" alt="Set Task Deadline"/>
  <img src="Screenshots/specifyTaskDetailsGrammarly.png" width="250" alt="Task Details"/>
</div>

### 🎯 Advanced Features
<div align="center">
  <img src="Screenshots/deleteTasks.png" width="250" alt="Delete Task Confirmation"/>
  <img src="Screenshots/createTaskError.png" width="250" alt="Form Validation"/>
  <img src="Screenshots/homepage(landscape).png" width="400" alt="Landscape Mode"/>
</div>

### 🎨 UI Highlights
<div align="center">
  <img src="Screenshots/tryOurStylus.png" width="250" alt="Modern UI Design"/>
</div>

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Yuvraj Jaiswal**
- 🌐 Portfolio: [yuvrajjaiswal-dev.vercel.app](https://yuvrajjaiswal-dev.vercel.app/)
- GitHub: [@YuvrajJais9257](https://github.com/YuvrajJais9257)
- LinkedIn: [yuvraj-jaiswal-65ab5a217](https://www.linkedin.com/in/yuvraj-jaiswal-65ab5a217/)

## 🙏 Acknowledgments

- React Native community for excellent documentation
- NestJS team for the powerful framework
- MongoDB for flexible data storage

---

⭐ **Star this repository if you found it helpful!**