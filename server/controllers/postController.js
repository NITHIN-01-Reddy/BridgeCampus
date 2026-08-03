import Post from "../models/Post.js";
import User from "../models/User.js";
import createNotification
from "../utils/createNotification.js";
export const createPost = async (req, res) => {
  try {

    const user = await User.findById(req.user.id);

    const imageUrls = [];

    if (req.files) {

      req.files.forEach((file) => {

        imageUrls.push(file.path);

      });

    }

    const post = await Post.create({

      author: user._id,

      authorName: user.name,

      authorRole: user.role,

      authorProfile:
        user.profileImage || "",

      text: req.body.text,

      images: imageUrls,

    });

    res.status(201).json(post);

  }

  catch (error) {

    res.status(500).json({

      message: error.message,

    });

  }

};

export const getPosts =
async(req,res)=>{

try{

const posts =
await Post.find()
.sort({
createdAt:-1
});

res.json(posts);

}

catch(error){

res.status(500).json({
message:error.message
});

}

};

export const likePost =
async(req,res)=>{

try{

const post =
await Post.findById(
req.params.id
);

const userId =
req.user.id;

if(
post.likes.includes(
userId
)
){

post.likes =
post.likes.filter(
id=>id!==userId
);

}else{

post.likes.push(
userId
);

}

if (
  post.author.toString() !==
  req.user.id
) {

  await createNotification({

    receiver: post.author,

    sender: req.user.id,

    senderName: user.name,

    senderRole: user.role,

    type: "LIKE",

    message:
      `${user.name} liked your post.`,

    link: `/feed/${post._id}`,

  });

}

await post.save();

res.json(post);

}

catch(error){

res.status(500).json({
message:error.message
});

}

};

export const addComment =
async(req,res)=>{

try{

const post =
await Post.findById(
req.params.id
);

post.comments.push({

user:req.user.name,

text:req.body.text

});

await post.save();

res.json(post);

}

catch(error){

res.status(500).json({
message:error.message
});

}

};