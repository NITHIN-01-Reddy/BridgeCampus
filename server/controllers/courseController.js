import Course
from "../models/Course.js";

export const createCourse =
async(req,res)=>{

try{

const course =
await Course.create(
req.body
);

res.status(201).json(
course
);

}

catch(error){

res.status(500).json({
message:error.message
});

}

};

export const getCourses =
async(req,res)=>{

try{

const courses =
await Course.find();

res.json(
courses
);

}

catch(error){

res.status(500).json({
message:error.message
});

}

};