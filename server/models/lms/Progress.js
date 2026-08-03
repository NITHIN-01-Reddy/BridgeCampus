import mongoose from "mongoose";

const progressSchema=new mongoose.Schema(

{

student:{

type:mongoose.Schema.Types.ObjectId,

ref:"User",

required:true

},

course:{

type:mongoose.Schema.Types.ObjectId,

ref:"Course",

required:true

},

completedLessons:[

{

type:mongoose.Schema.Types.ObjectId,

ref:"Lesson"

}

],

progress:{

type:Number,

default:0

},

lastLesson:{

type:mongoose.Schema.Types.ObjectId,

ref:"Lesson"

}

},

{

timestamps:true

}

);

export default mongoose.model(
"Progress",
progressSchema
);