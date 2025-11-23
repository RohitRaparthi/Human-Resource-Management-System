# Human Resource Management System (HRMS)

A full-stack Human Resource Management System built for organisation administrators to manage employees and team structures within a company.

## 🚀 Tech Stack

| Layer | Technology |
|------|------------|
| Frontend | React.js (Class + Functional Components), Axios, CSS Modules |
| Backend | Node.js, Express.js |
| Database | SQLite (persistent local SQL DB) |
| Auth | JWT + bcrypt password hashing |
| Relationship Mapping | Many-to-Many (Employees ↔ Teams) |

---

## 🎯 Features

### 🔐 Authentication
✔ Organisation admin login  
✔ JWT-based private routes  
✔ Secure password hashing (bcrypt)

### 👥 Employees Management
✔ Add new employees  
✔ View employee directory  
✔ Stored per-organisation only  
✔ Real-time UI refresh after CRUD  

### 🛠 Teams Management
✔ Create / Delete teams  
✔ Assign / Unassign employees to teams  
✔ Team-specific employee listing  
✔ Many-to-many relationship maintained using `employee_teams` join table  

### 🎨 UI / UX Design
✔ Modern corporate **blue HR theme**  
✔ **Top bar navigation**  
✔ Clear table layout for employees  
✔ Highlight active team selection  
✔ Smooth hover and focus styling  

---

## 🧩 Database Schema

### organisations
- id (PK)
- name

### users
- id (PK)
- organisation_id (FK → organisations.id)
- name
- email (unique)
- password_hash

### employees
- id (PK)
- organisation_id (FK → organisations.id)
- first_name
- last_name
- email

### teams
- id (PK)
- organisation_id (FK → organisations.id)
- name
- description

### employee_teams (Join Table — Many-to-Many)
- id (PK)
- employee_id (FK → employees.id)
- team_id (FK → teams.id)

✔ Employees can belong to multiple teams  
✔ Data is fully isolated per organisation  

---

## 📂 Project Structure

```
backend/
├── src/
│ ├── routes/
│ │ ├── auth.js
│ │ ├── employees.js
│ │ └── teams.js
│ ├── middlewares/
│ │ └── auth.js
│ ├── database.js
│ └── createTables.js
├── package.json

frontend/
├── src/
│ ├── pages/
│ │ ├── Login.jsx
│ │ ├── Register.jsx
│ │ ├── Employees.jsx
│ │ └── Teams.jsx
│ ├── styles/
│ │ ├── global.css
│ │ ├── layout.css
│ │ ├── login.css
│ │ ├── employees.css
│ │ └── teams.css
│ ├── App.js
│ └── index.js
├── package.json

```
---

# ⚙️ Setup & Installation

## Backend Setup

```bash
cd backend
npm install
```

Create .env file:

```bash
PORT=5000
JWT_SECRET=super_secret_key_here
```

Start backend:

```bash
npm run dev
```

➡ API runs at: http://localhost:5000

## Frontend Setup

```bash
cd frontend
npm install
npm start
```

➡ UI runs on:  
http://localhost:3000

---

## 🔒 Security Considerations

- JWT verified on all protected routes
- Passwords hashed using bcrypt
- Organisation isolation enforced on all DB queries

---

## 🧪 API Endpoints Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /auth/login | Login |
| POST | /auth/register | Register organisation + admin |
| GET | /employees | List employees |
| POST | /employees | Create employee |
| GET | /teams | List teams |
| POST | /teams | Create team |
| POST | /teams/:id/assign | Assign employee |
| POST | /teams/:id/unassign | Remove employee |

---

## 📌 Assignment Checklist

| Requirement | Status |
|------------|:-----:|
| CRUD for employees | ✅ |
| CRUD for teams | ✅ |
| Authentication | ✅ |
| Many-to-many relationship | ✅ |
| SQL database | ✅ |
| UI Design | ⭐ Modern Corporate Theme |

---

## 🧑‍💼 Admin Registration

Before accessing Employees and Teams, the admin must create an organisation account.

### Register a New Organisation (via UI)

1️⃣ Go to → http://localhost:3000/register  
2️⃣ Fill in details such as:
- Organisation Name
- Admin Full Name
- Admin Email
- Password

3️⃣ After registration, you will be automatically logged in and redirected to **Employees** page.


### Default Demo Login (Optional for Testing)

You can use the following test credentials if sample data is inserted:

**Email:** admin@example.com  
**Password:** admin123  

> ⚠ If demo credentials do not work, please register a new account using the **Register** page.

---

## 🖼️ Screenshots

### 🔐 Login Page
![Login Page Screenshot](./frontend/public/screenshots/login.png)

---

### 👥 Employees Page
![Employees Page Screenshot](./frontend/public/screenshots/employees.png)

---

### 🛠 Teams Page
![Teams Page Screenshot](./frontend/public/screenshots/teams.png)

---

### 📝 Register Organisation Page
![Register Page Screenshot](./frontend/public/screenshots/register.png)


---

## 👨‍💻 Author

**Rohit Raparthi**  
📧 [rohit.raparthi2003@gmail.com](mailto:rohit.raparthi2003@gmail.com)  
💼 [LinkedIn](https://www.linkedin.com/in/rohit-raparthi/) / [GitHub](https://github.com/RohitRaparthi/)

