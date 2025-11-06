# 📱 React Native Todo App

A full-stack mobile task management application built with **React Native CLI** and **NestJS** backend, featuring secure JWT authentication and comprehensive task management capabilities.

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
git clone https://github.com/YOUR_USERNAME/react-native-todo-app.git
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

### Authentication
1. **Register**: Create account with email/password
2. **Login**: Secure authentication with JWT tokens
3. **Auto-refresh**: Seamless token management

### Task Management
1. **Create Task**: Add title, description, priority, deadline
2. **View Tasks**: List with priority indicators and status
3. **Edit Task**: Update any task properties
4. **Complete Task**: Toggle completion status
5. **Delete Task**: Remove tasks with confirmation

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

*Add screenshots of your app here*

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- React Native community for excellent documentation
- NestJS team for the powerful framework
- MongoDB for flexible data storage

---

⭐ **Star this repository if you found it helpful!**