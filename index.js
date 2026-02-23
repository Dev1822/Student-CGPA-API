const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors()); 

const students = [
  {
    id: 1,
    name: "Aarav Sharma",
    branch: "CSE",
    semester: 8,
    cgpa: 9.3
  },
  {
    id: 2,
    name: "Ishita Verma",
    branch: "IT",
    semester: 7,
    cgpa: 8.9
  },
  {
    id: 3,
    name: "Rohan Kulkarni",
    branch: "ECE",
    semester: 6,
    cgpa: 8.4
  },
  {
    id: 4,
    name: "Meera Iyer",
    branch: "CSE",
    semester: 8,
    cgpa: 9.1
  },
  {
    id: 5,
    name: "Kunal Deshmukh",
    branch: "IT",
    semester: 5,
    cgpa: 7.8
  },
  {
    id: 6,
    name: "Ananya Reddy",
    branch: "CSE",
    semester: 6,
    cgpa: 8.7
  },
  {
    id: 7,
    name: "Vikram Patil",
    branch: "ECE",
    semester: 7,
    cgpa: 8.2
  },
  {
    id: 8,
    name: "Priyanka Nair",
    branch: "AI",
    semester: 4,
    cgpa: 8.8
  },
  {
    id: 9,
    name: "Harsh Mehta",
    branch: "Data Science",
    semester: 5,
    cgpa: 8.0
  },
  {
    id: 10,
    name: "Neha Gupta",
    branch: "CSE",
    semester: 6,
    cgpa: 7.9
  }
];

app.get("/", (req, res) => {
  res.send("Express server is running");
});

app.get("/students",(req,res)=>{
    res.status(200).json(students);
})

app.get("/students/topper",(req,res)=>{
    let len=students.length;
    if(len==0){
        res.status(404).send("404 NOT FOUND")
    }
    else{
        let max=0
        let student=students[0]
        for(let i of students){
            if(i.cgpa>max){
                max=i.cgpa
                student=i
            }
        }
        res.status(200).json(student)
    }
})

app.get("/students/average",(req,res)=>{
    let total=0;
    for(let i of students){
        total+=i.cgpa
    }
    let len=students.length;
    let avg=total/len
    res.status(200).send(avg);
})

app.get("/students/count",(req,res)=>{
    res.status(200).send(students.length);
})

app.get("/students/:id",(req,res)=>{
    let reqId=req.params.id;
    let student={}
    let found=false;
    for(let i of students){
        if(i.id==reqId){
            student=i;
            found=true;
        }
    }
    if(found){
        res.status(200).json(student);
    }
    else{
        res.status(404).send("404 NOT FOUND");
    }
})

app.get("/students/branch/:branch",(req,res)=>{
    let reqBranch=req.params.branch;
    let studentArr=[];
    for(let i of students){
        if(i.branch===reqBranch){
            studentArr.push(i)
        }
    }
    let len=studentArr.length
    if(len==0){
        res.status(404).send("404 NOT FOUND")
    }
    else{
        res.status(200).json(studentArr)
    }
})

app.listen(3000, () => {
  console.log("Server started on port 3000");
});
 