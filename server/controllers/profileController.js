import User from "../models/User.js";

//get profile
export const getProfile = async (
  req,
  res
) => {

  try {

    const user =
      await User.findById(
        req.user.id
      );

    res.status(200).json(user);

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};
//update profile
export const updateProfile = async (
  req,
  res
) => {

  try {

    const user =
      await User.findById(
        req.user.id
      );

    if (!user) {

      return res.status(404).json({
        message: "User not found"
      });

    }

    user.bio =
      req.body.bio;

    user.skills =
      req.body.skills;

    user.interests =
req.body.interests;  

    user.linkedin =
      req.body.linkedin;

    user.github =
      req.body.github;

    user.experience =
      req.body.experience;

    user.resume =
      req.body.resume;

    await user.save();

    res.status(200).json(user);

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

export const uploadProfileImage =
async (
req,
res
)=>{

try{

const user =
await User.findById(
req.user.id
);

user.profileImage =
req.file.path;

await user.save();

res.status(200).json({

message:
"Profile image uploaded",

profileImage:
user.profileImage

});

}

catch(error){

res.status(500).json({

message:
error.message

});

}

};

export const uploadResume =
async (
req,
res
)=>{

try{

const user =
await User.findById(
req.user.id
);

user.resume =
req.file.path;

await user.save();

res.status(200).json({

message:
"Resume uploaded successfully",

resume:
user.resume

});

}

catch(error){

res.status(500).json({

message:
error.message

});

}

};