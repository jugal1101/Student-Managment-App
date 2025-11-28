# 🎓 Student Management System
A React JS Project with CRUD, Authentication, Redux, and JSON Server
## 📌 Project Overview

The Student Management System is a web-based application built using React JS, designed to manage student records efficiently.
The app supports full CRUD operations, authentication, sorting, filtering, and responsive UI. It uses Redux Toolkit for state management and JSON Server as a mock backend.

This project is created as part of the React Practical Exam.

## 🚀 Features
###🧩 Student CRUD Operations

Add new student

View list of all students

Update student details

Delete student records

View individual student profile

## 🔐 User Authentication

Login system using /users endpoint

Stores user session in localStorage

Protected routes using a PrivateRoute component

Only authenticated users can:

Add Students

Edit Students

Delete Students
## 🎨 UI / UX

Clean and responsive UI

Built using Bootstrap

User-friendly forms

Navigation menu using a Navbar

## 📁 Folder Structure
src/
 ├── components/
 │   ├── Navbar.jsx
 │   ├── Login.jsx
 │   ├── StudentList.jsx
 │   ├── StudentForm.jsx
 │   ├── StudentDetails.jsx
 │   ├── PrivateRoute.jsx
 │
 ├── redux/
 │   ├── store.js
 │   ├── Slices/
 │       ├── AuthSlice.js
 │       ├── StudentSlice.js
 │
 ├── App.js
 ├── index.js

## 🛠️ Tech Stack

React JS

React Router DOM

Redux Toolkit

Redux Thunk

Bootstrap 5
fetch
JSON Server

## 🔧 Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/yourusername/student-management-system.git
cd student-management-system

2️⃣ Install Dependencies
npm install

3️⃣ Setup JSON Server

Create a db.json file in the root:

{
  "students": [],
  "users": [
    {
      "id": 1,
      "email": "admin@gmail.com",
      "password": "123456",
      "name": "Admin User"
    }
  ]
}


Start the JSON Server:

npx json-server --watch db.json --port 3000

4️⃣ Start the React App
npm start

## 🔐 Authentication Logic

Login is verified using JSON Server by matching email and password:

GET http://localhost:3000/users?email=YOUR_EMAIL&password=YOUR_PASSWORD


If a user is found → Login successful
Else → Show login error

User data is stored in localStorage for session management.

## 📌 Modules Summary
👥 Student Management

Add students

Update student details

Delete student records

View student profile

List all students from /students endpoint

## 🔒 Private Routes

Only logged-in users can:

Add Students

Edit Students

Delete Students

## 📸 video

https://github.com/user-attachments/assets/d81b0f09-97bc-403e-b8e0-cdda1836c279





https://github.com/user-attachments/assets/420bc56c-ae37-425b-b584-01e72f52454a



