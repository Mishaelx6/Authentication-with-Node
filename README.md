# Authentication-with-Node

Building a comprehensive authentication system using pure Node.js

## 🏰 Overview

This project demonstrates three different authentication methods implemented with pure Node.js, following the "Gatekeeper's Protocol" analogy where authentication is the process of verifying identity before granting access to protected resources.

## 🛡️ Authentication Methods Implemented

### 1. Password-Based Authentication (The Secret Word)
- **Register**: `POST /auth/password/register`
- **Login**: `POST /auth/password/login`
- Simple username/password verification
- Passwords are securely hashed using PBKDF2

### 2. Session-Based Authentication (The Ticket Stub)
- **Login**: `POST /auth/session/login`
- **Verify**: `GET /auth/session/verify`
- **Logout**: `POST /auth/session/logout`
- Server-side session management with 30-minute expiration
- Stateful authentication ideal for traditional web applications

### 3. Token-Based Authentication (The Wristband)
- **Login**: `POST /auth/token/login`
- **Verify**: `GET /auth/token/verify`
- JWT-like tokens with expiration
- Stateless authentication perfect for modern APIs and SPAs

## 🚀 Quick Start

### Prerequisites
- Node.js installed on your system

### Installation & Running

1. **Clone the repository**
   ```bash
   git clone https://github.com/Mishaelx6/Authentication-with-Node.git
   cd Authentication-with-Node
   ```

2. **Navigate to source directory**
   ```bash
   cd src
   ```

3. **Start the server**
   ```bash
   node server.js
   ```

4. **Access the API documentation**
   - Open your browser to: http://localhost:3000/docs
   - Interactive Swagger UI with all endpoints

## 📚 API Documentation

### Interactive Documentation
- **Swagger UI**: http://localhost:3000/docs
- **Raw OpenAPI JSON**: http://localhost:3000/api-docs

### Base URL
```
http://localhost:3000
```

## 🔧 Testing Endpoints

### Password Authentication
```powershell
# Register a new user
Invoke-WebRequest -Uri "http://localhost:3000/auth/password/register" -Method POST -ContentType "application/json" -Body '{"username":"user@example.com","password":"password123"}'

# Login with password
Invoke-WebRequest -Uri "http://localhost:3000/auth/password/login" -Method POST -ContentType "application/json" -Body '{"username":"user@example.com","password":"password123"}'
```

### Session Authentication
```powershell
# Login and create session
$response = Invoke-WebRequest -Uri "http://localhost:3000/auth/session/login" -Method POST -ContentType "application/json" -Body '{"username":"user@example.com","password":"password123"}'
$sessionId = ($response.Content | ConvertFrom-Json).sessionId

# Verify session
Invoke-WebRequest -Uri "http://localhost:3000/auth/session/verify" -Method GET -Headers @{"Authorization"="Bearer $sessionId"}

# Logout
Invoke-WebRequest -Uri "http://localhost:3000/auth/session/logout" -Method POST -Headers @{"Authorization"="Bearer $sessionId"}
```

### Token Authentication
```powershell
# Login and get token
$response = Invoke-WebRequest -Uri "http://localhost:3000/auth/token/login" -Method POST -ContentType "application/json" -Body '{"username":"user@example.com","password":"password123"}'
$token = ($response.Content | ConvertFrom-Json).token

# Verify token
Invoke-WebRequest -Uri "http://localhost:3000/auth/token/verify" -Method GET -Headers @{"Authorization"="Bearer $token"}
```

## 🏗️ Project Structure

```
Authentication-with-Node/
├── src/
│   ├── auth/
│   │   ├── password.js      # Password-based auth logic
│   │   ├── session.js       # Session management
│   │   └── token.js         # JWT token handling
│   ├── utils/
│   │   ├── crypto.js        # Password hashing & crypto utilities
│   │   ├── storage.js       # In-memory data storage
│   │   ├── swagger.js       # OpenAPI definition
│   │   └── swagger-ui.js    # Swagger UI integration
│   └── server.js            # Main HTTP server
├── research/
│   └── authentication-research.md  # Research documentation
└── README.md                # This file
```

## 🔒 Security Features

- **Password Hashing**: PBKDF2 with 10,000 iterations, 64-byte key length, SHA-512
- **Session Management**: Secure random session IDs with automatic expiration
- **Token Security**: HMAC-SHA256 signed tokens with expiration
- **Input Validation**: JSON parsing with error handling
- **CORS Support**: Cross-origin resource sharing headers

## 🎯 Use Cases

| Method | Best For | Characteristics |
|--------|----------|----------------|
| **Password** | Simple authentication | Basic, traditional approach |
| **Session** | Traditional web apps | Server-side state, easy management |
| **Token** | Modern APIs/SPAs | Stateless, scalable, mobile-friendly |

## 🛠️ Technologies Used

- **Node.js** - Runtime environment
- **HTTP Module** - Built-in Node.js HTTP server
- **Crypto Module** - Password hashing and token signing
- **OpenAPI 3.0** - API documentation standard
- **Swagger UI** - Interactive API documentation

## 📝 Development Notes

- Uses in-memory storage (Maps) for demonstration
- No external dependencies required
- Pure Node.js implementation - no frameworks
- Educational focus on authentication concepts

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is for educational purposes to demonstrate authentication concepts in Node.js. 
