 # 💼 HireTrack – Role-Based Job Board (Full Stack)

# HireTrack

**HireTrack** is a full-stack job board web application where users can search and apply for jobs, and recruiters can post jobs and manage applicants — with full **authentication**, **role-based access**, and **protected APIs**.

> Built with **Node.js**, **Express**, **MySQL**, **Sequelize**, and **React.js**

---

## 🚀 Features

### 👤 Job Seeker (User)
- Secure registration & login
- Browse job listings with filters & pagination
- Apply to jobs (restricted to one application per job)
- Receive confirmation feedback upon application

### 🧑‍💼 Recruiter
- Register & login securely
- Post jobs with title, location, and description
- Manage their posted jobs
- View applicants for each job

### 🛡️ Common Features
- JWT-based authentication
- Role-based access control (user/recruiter)
- Protected frontend routes via custom middleware
- Global auth state management using React Context API
- Toast notifications for user actions
- Pagination and filtering on job board
- Clean folder structure optimized for GitHub

---

## ⚙️ Tech Stack

| **Frontend**             | **Backend**              |
|--------------------------|--------------------------|
| React (Vite)             | Node.js + Express        |
| React Router DOM         | Sequelize ORM            |
| Context API              | MySQL Database           |
| Axios                    | JWT Authentication       |
| React Toastify           | Bcrypt for password hashing |

---

## 🧠 What I Learned

- Structuring a full-stack project cleanly (frontend + backend)
- Implementing role-based route protection (server-side & client-side)
- Using Sequelize with raw SQL joins and model relationships
- Managing authentication state with Context API
- Designing dynamic UI components based on user roles
- Leveraging GitHub workflows for version control and code organization

---

## 📁 Folder Structure

```
hiretrack/
├── hiretrack-backend/        # Express + Sequelize + MySQL API
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   └── config/
├── hiretrack-frontend/       # React + Vite + Context API
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── context/
│   │   └── api/
├── README.md
```

---

## 🖥️ How to Run Locally

### 1. Clone the Repository
```bash
git clone https://github.com/tusharmalhotra-dev/hiretrack.git
cd hiretrack
```

### 2. Setup Backend (Node + Express)
```bash
cd hiretrack-backend
npm install
```

Create a `.env` file and add:
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=hiretrack
JWT_SECRET=your_jwt_secret
```

Start the backend server:
```bash
npm start
```

### 3. Setup Frontend (React)
```bash
cd ../hiretrack-frontend
npm install
npm run dev
```

Access the application:
- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend: [http://localhost:5000](http://localhost:5000)

✅ Ensure MySQL server is running locally.

---

## 📌 Future Improvements (Optional)
- Resume uploads with file preview
- Interview scheduling system
- Admin dashboard for metrics
- Deployment on Render + Netlify
- Mobile responsiveness and UI library integration

---

## 💡 Tip for Interviewers

Ask me about:
- Role-based route protection
- Sequelize model relationships
- Preventing duplicate job applications
- Frontend context persistence using localStorage

---

##  Author

**Tushar Malhotra**

