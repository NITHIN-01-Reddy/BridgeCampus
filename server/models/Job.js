import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
{
    title:{
        type:String,
        required:true
    },

    company:{
        type:String,
        required:true
    },

    opportunityType:{
        type:String,
        enum:[
            "Job",
            "Internship",
            "Hackathon",
            "Opportunity"
        ],
        required:true
    },

    location:{
        type:String,
        required:true
    },

    description:{
        type:String,
        required:true
    },

    applyLink:{
        type:String,
        required:true
    },

    postedBy:{
        type:String,
        required:true
    },

    postedByRole:{
        type:String,
        required:true
    },

    skills: {
  type: String,
  required: true,
},

},
{
    timestamps:true
}
);

export default mongoose.model("Job",jobSchema);