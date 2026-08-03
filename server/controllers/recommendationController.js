import User from "../models/User.js";
import Job
from "../models/Job.js";
import Course
from "../models/Course.js";

export const recommendMentors =
async (
req,
res
)=>{

try{

const student =
await User.findById(
req.user.id
);

if(
student.role !==
"student"
){

return res.status(403).json({
message:
"Only students allowed"
});

}

const studentSkills =
student.skills
.toLowerCase()
.split(",");

const mentors =
await User.find({

role:"mentor"

});

const recommendations =
mentors.map(

mentor=>{

const mentorSkills =
mentor.skills
.toLowerCase()
.split(",");

let score = 0;

studentSkills.forEach(

skill=>{

if(
mentorSkills.includes(
skill.trim()
)
){

score++;

}

}

);

return{

mentor,
score

};

}

);

const sorted =
recommendations
.sort(
(a,b)=>
b.score-a.score
);

res.json(
sorted.slice(0,5)
);

}

catch(error){

res.status(500).json({
message:error.message
});

}

};

export const recommendAlumni =
async (req, res) => {

  try {

    const student =
      await User.findById(
        req.user.id
      );

    if (
      student.role !== "student"
    ) {

      return res.status(403).json({
        message:
          "Only students allowed",
      });

    }

    const studentSkills =
      student.skills
        ?.toLowerCase()
        .split(",") || [];

    const alumni =
      await User.find({
        role: "alumni",
      });

    const recommendations =
      alumni.map((alumnus) => {

        const alumniSkills =
          alumnus.skills
            ?.toLowerCase()
            .split(",") || [];

        let score = 0;

        studentSkills.forEach(
          (skill) => {

            if (
              alumniSkills.includes(
                skill.trim()
              )
            ) {
              score++;
            }

          }
        );

        return {
          alumni: alumnus,
          score,
        };

      });

    const sorted =
      recommendations.sort(
        (a, b) =>
          b.score - a.score
      );

    res.json(
      sorted.slice(0, 5)
    );

  }

  catch (error) {

    res.status(500).json({
      message:
        error.message,
    });

  }

};
export const recommendJobs =
async (req,res)=>{

try{

const student =
await User.findById(
req.user.id
);

const studentSkills =
student.skills
?.toLowerCase()
.split(",") || [];

const jobs =
await Job.find();

const recommendations =
jobs.map(job=>{

const jobSkills =
job.skills
?.toLowerCase()
.split(",") || [];

let score = 0;

studentSkills.forEach(

skill=>{

if(

jobSkills.includes(
skill.trim()
)

){

score++;

}

}

);

return{

job,
score

};

});

const sorted =
recommendations
.sort(
(a,b)=>
b.score-a.score
);

res.json(
sorted.slice(0,10)
);

}

catch(error){

res.status(500).json({

message:
error.message

});

}

};

export const recommendCourses =
async(req,res)=>{

try{

const student =
await User.findById(
req.user.id
);

const interests =
student.interests
?.toLowerCase()
.split(",") || [];

const courses =
await Course.find();

const recommendations =
courses.map(course=>{

const category =
course.category
.toLowerCase();

let score = 0;

interests.forEach(

interest=>{

if(

category.includes(
interest.trim()
)

){

score++;

}

}

);

return{

course,
score

};

});

const sorted =
recommendations
.sort(
(a,b)=>
b.score-a.score
);

res.json(
sorted.slice(0,10)
);

}

catch(error){

res.status(500).json({
message:error.message
});

}

};