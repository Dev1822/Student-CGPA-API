# Student CGPA API

## Project Title

Student CGPA API (Using In-Memory JSON Database)

---

## Objective

The objective of this project is to build a RESTful API using Express.js to manage student academic performance records stored in an in-memory JSON array.

This project demonstrates:

- REST API design using Express.js
- Static and dynamic routes
- Data filtering and aggregation
- Proper HTTP status codes
- Backend deployment on Render

No external database is used.

---

## List of Implemented Routes

### Static Routes

1. **GET /students**  
   Returns all student records.

2. **GET /students/topper**  
   Returns the student with the highest CGPA.

3. **GET /students/average**  
   Returns the average CGPA of all students.

4. **GET /students/count**  
   Returns the total number of students.

---

### Dynamic Routes

5. **GET /students/:id**  
   Returns student details by student ID.

6. **GET /students/branch/:branchName**  
   Returns all students from a specific branch.

---

## Sample API URLs

Get All Students  
https://student-cgpa-api-1.onrender.com/students

Get Topper  
https://student-cgpa-api-1.onrender.com/students/topper

Get Average CGPA  
https://student-cgpa-api-1.onrender.com/students/average

Get Student Count  
https://student-cgpa-api-1.onrender.com/students/count

Get Student by ID  
https://student-cgpa-api-1.onrender.com/students/1

Get Students by Branch  
https://student-cgpa-api-1.onrender.com/students/branch/CSE

---

## Steps to Run Locally

### 1. Clone the repository

git clone https://github.com/your-username/student-cgpa-api.git

### 2. Navigate to project folder

cd student-cgpa-api

### 3. Install dependencies

npm install

### 4. Run the server

node server.js

OR

npm start

### 5. Open in browser

http://localhost:5000/students

---

## Deployed Link

https://student-cgpa-api-1.onrender.com/

---