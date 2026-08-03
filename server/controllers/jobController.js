import Job from "../models/Job.js";

export const createJob = async(req,res)=>{

try{

if(
req.user.role !== "teacher" &&
req.user.role !== "mentor" &&
req.user.role !== "alumni"
){
return res.status(403).json({
message:"Only teachers, mentors and alumni can post opportunities"
});
}

const job = await Job.create({

title:req.body.title,

company:req.body.company,

opportunityType:req.body.opportunityType,

location:req.body.location,

description:req.body.description,

applyLink:req.body.applyLink,

postedBy:req.user.name,

postedByRole:req.user.role

});

res.status(201).json(job);

}

catch(error){

res.status(500).json({
message:error.message
});

}

};

export const getJobs = async(req,res)=>{

try{

const jobs = await Job.find()
.sort({
createdAt:-1
});

res.status(200).json(jobs);

}

catch(error){

res.status(500).json({
message:error.message
});

}

};

export const deleteJob = async (
  req,
  res
) => {

  try {

    const job =
      await Job.findById(
        req.params.id
      );

    if (!job) {

      return res
        .status(404)
        .json({
          message:
            "Opportunity not found"
        });

    }

    if (

      req.user.role === "admin"

      ||

      job.postedBy === req.user.name

    ) {

      await Job.findByIdAndDelete(
        req.params.id
      );

      return res
        .status(200)
        .json({
          message:
            "Opportunity deleted"
        });

    }

    res.status(403).json({
      message:
        "Not authorized"
    });

  }

  catch (error) {

    res.status(500).json({
      message:
        error.message
    });

  }

};