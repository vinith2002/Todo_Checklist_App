# 📝 Todo Management System

A full-stack Todo Management application built with **Spring Boot**, **Spring Security**, **JWT Authentication**, **Spring Data JPA**, **H2 Database**, and a simple **HTML, CSS, JavaScript** frontend. The application allows users to securely register, log in, and manage their personal todo lists.

---

## 🚀 Features

- 🔐 User Registration
- 🔑 User Login with JWT Authentication
- 🔒 Secure REST APIs using Spring Security
- ✅ Create Todo
- 📋 View All Todos
- ✏️ Update Todo Status
- ❌ Delete Todo
- 📄 Pagination Support
- 🔐 Password Encryption using BCrypt
- 💾 H2 In-Memory Database

---

## 🛠️ Tech Stack

### Backend
- Java 21
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- JWT (JSON Web Token)
- H2 Database
- Maven
- Lombok

### Frontend
- HTML5
- CSS3
- JavaScript (ES6)
- Fetch API

---

## 📁 Project Structure

```
src
├── controller
├── service
├── repository
├── models
├── security
├── util
└── resources

frontend
├── login.html
├── register.html
├── todos.html
├── style.css
└── script.js
```

---

## 🔑 Authentication Flow

1. Register a new user.
2. Login using email and password.
3. Receive a JWT token.
4. Store the token in Local Storage.
5. Send the token with every protected request.

```
Authorization: Bearer <JWT_TOKEN>
```

---

## 📌 REST API Endpoints

### Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login and generate JWT |

### Todo APIs

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/todo/create` | Create Todo |
| GET | `/todo` | Get All Todos |
| GET | `/todo/{id}` | Get Todo by ID |
| PUT | `/todo` | Update Todo |
| DELETE | `/todo/{id}` | Delete Todo |
| GET | `/todo/page?page=0&size=5` | Pagination |

---

## ⚙️ Getting Started

### Clone the Repository

```bash
git clone https://github.com/your-username/todo-management-system.git
```

### Navigate to the Project

```bash
cd todo-management-system
```

### Build the Project

```bash
mvn clean install
```

### Run the Application

```bash
mvn spring-boot:run
```

The backend will start on:

```
http://localhost:8080
```

---

## 🗄️ H2 Database

H2 Console:

```
http://localhost:8080/h2-console
```

Configuration:

```
JDBC URL : jdbc:h2:mem:tododb
Username : sa
Password :
```

---

## 📸 Screens

- Login Page
- Registration Page
- Todo Dashboard

*(Add screenshots here if available.)*

---

## 📈 Future Improvements

- User-specific Todo ownership
- Due dates and reminders
- Categories and tags
- Search and filtering
- Responsive UI
- Docker support
- MySQL/PostgreSQL integration
- Unit & Integration Testing

---

## 👨‍💻 Author

**Vinith S**

Backend Developer | Java | Spring Boot | Spring Security | REST APIs
