import User from "../models/User.js";

export const saveJob = async (
req,
res
) => {

try{

const user =
await User.findById(
req.user.id
);

if(
!user.savedJobs.includes(
req.params.jobId
)
){

user.savedJobs.push(
req.params.jobId
);

await user.save();

}

res.status(200).json({
message:"Job saved successfully"
});

}

catch(error){

res.status(500).json({
message:error.message
});

}

};
export const getSavedJobs =
async (
req,
res
)=>{

try{

const user =
await User.findById(
req.user.id
)
.populate("savedJobs");

res.json(
user.savedJobs
);

}

catch(error){

res.status(500).json({
message:error.message
});

}

};