# TODO App Backend

A clean and well-structured Node.js backend project for a TODO application with JWT authentication, built using Express.js and MySQL.

## 🚀 Features

- **User Authentication**: Register and login with JWT tokens
- **CRUD Operations**: Create, read, update, and delete todos
- **User Isolation**: Each user can only access their own todos
- **Input Validation**: Comprehensive validation for all endpoints
- **Error Handling**: Centralized error handling middleware
- **Clean Architecture**: HMVC-like structure for scalability

## 📁 Project Structure

```
.
├── app/
│   ├── core/
│   │   ├── config/
│   │   │   └── database.config.js
│   │   ├── helpers/
│   │   │   └── jwt.helper.js
│   │   └── middleware/
│   │       ├── auth.middleware.js
│   │       └── errorHandler.middleware.js
│   └── modules/
│       ├── auth/
│       │   ├── controllers/
│       │   │   └── auth.controller.js
│       │   ├── models/
│       │   │   └── user.model.js
│       │   ├── routes/
│       │   │   └── auth.routes.js
│       │   ├── services/
│       │   │   └── auth.service.js
│       │   └── validators/
│       │       └── auth.validator.js
│       └── todos/
│           ├── controllers/
│           │   └── todo.controller.js
│           ├── models/
│           │   └── todo.model.js
│           ├── routes/
│           │   └── todo.routes.js
│           ├── services/
│           │   └── todo.service.js
│           └── validators/
│               └── todo.validator.js
├── public/
├── .env
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## 🛠️ Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Database
- **Sequelize** - ORM for MySQL
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **express-validator** - Input validation
- **dotenv** - Environment variables
- **Nodemon** - Development server with auto-reload

## 📦 Installation

1. **Clone the repository** (or navigate to the project directory)

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   # Server Configuration
   PORT=3000
   NODE_ENV=development

   # MySQL Database Configuration
   DB_HOST=localhost
   DB_PORT=3306
   DB_NAME=todo_app
   DB_USER=root
   DB_PASSWORD=your_mysql_password

   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRES_IN=7d
   ```

4. **Set up MySQL database**
   
   - Install MySQL if you haven't already
   - Create a database:
     ```sql
     CREATE DATABASE todo_app;
     ```
   - Make sure MySQL service is running:
     ```bash
     # Windows
     net start MySQL80
     
     # macOS (using Homebrew)
     brew services start mysql
     
     # Linux
     sudo systemctl start mysql
     ```

5. **Run database migrations**
   
   ```bash
   # Run all pending migrations
   npm run migrate
   ```
   
   This will create all necessary tables (users, todos) in your database.
   
   For more information about migrations, see [database/README.md](database/README.md)

## 🚀 Running the Application

### Development Mode (with Nodemon)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in `.env`).

## 📡 API Endpoints

### Authentication

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "jwt_token_here"
  }
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "jwt_token_here"
  }
}
```

### Todos (Protected Routes - Require Authentication)

**Note:** All todo endpoints require authentication. Include the JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

#### Get All Todos
```http
GET /api/todos
Authorization: Bearer <token>

# Optional query parameter to filter by completion status
GET /api/todos?completed=true
GET /api/todos?completed=false
```

#### Get Single Todo
```http
GET /api/todos/:id
Authorization: Bearer <token>
```

#### Create Todo
```http
POST /api/todos
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the TODO app backend",
  "completed": false
}
```

#### Update Todo
```http
PUT /api/todos/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated title",
  "description": "Updated description",
  "completed": true
}
```

#### Delete Todo
```http
DELETE /api/todos/:id
Authorization: Bearer <token>
```

### Health Check
```http
GET /health
```

## 🔒 Authentication Flow

1. User registers or logs in
2. Server returns a JWT token
3. Client includes the token in the `Authorization` header for protected routes:
   ```
   Authorization: Bearer <token>
   ```
4. Server validates the token and attaches user info to `req.user`

## 📝 Validation Rules

### User Registration/Login
- **Name**: Required, 2-50 characters
- **Email**: Required, valid email format
- **Password**: Required, minimum 6 characters

### Todo
- **Title**: Required, 1-200 characters
- **Description**: Optional, max 1000 characters
- **Completed**: Optional, boolean

## 🏗️ Architecture

The project follows an **HMVC (Hierarchical Model-View-Controller)** pattern:

- **Models**: Database schemas and models
- **Controllers**: Handle HTTP requests/responses
- **Services**: Business logic (separated from controllers)
- **Validators**: Input validation rules
- **Routes**: API endpoint definitions
- **Middleware**: Cross-cutting concerns (auth, error handling)
- **Helpers**: Reusable utility functions

This structure ensures:
- ✅ Separation of concerns
- ✅ Reusability
- ✅ Easy testing
- ✅ Scalability

## 🐛 Error Handling

The application includes centralized error handling:

- Validation errors return `400 Bad Request`
- Authentication errors return `401 Unauthorized`
- Not found errors return `404 Not Found`
- Server errors return `500 Internal Server Error`

All errors follow this format:
```json
{
  "success": false,
  "message": "Error message here"
}
```

## 🔧 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `NODE_ENV` | Environment mode | `development` |
| `DB_HOST` | MySQL host | `localhost` |
| `DB_PORT` | MySQL port | `3306` |
| `DB_NAME` | MySQL database name | `todo_app` |
| `DB_USER` | MySQL username | `root` |
| `DB_PASSWORD` | MySQL password | Required |
| `JWT_SECRET` | Secret key for JWT | Required |
| `JWT_EXPIRES_IN` | JWT expiration time | `7d` |

## 📄 License

ISC

## 👨‍💻 Development

### Project Scripts

- `npm run dev` - Start development server with Nodemon
- `npm start` - Start production server
- `npm run migrate` - Run all pending database migrations
- `npm run migrate:undo` - Rollback the last migration
- `npm run migrate:undo:all` - Rollback all migrations
- `npm run migrate:status` - Show migration status
- `npm run migration:generate -- <name>` - Generate a new migration file

### Code Style

- Use async/await for asynchronous operations
- Follow the existing folder structure
- Keep business logic in services, not controllers
- Use validators for input validation
- Handle errors properly with try/catch

## 🤝 Contributing

1. Follow the existing code structure
2. Add proper validation
3. Handle errors appropriately
4. Test your endpoints

## 📞 Support

For issues or questions, please open an issue in the repository.

