import React,
{
useEffect,
useState
}
from "react";

import axios from "axios";

import PostForm
from "../components/feed/PostForm";

import PostCard
from "../components/feed/PostCard";

import CreatePost
from "../components/feed/CreatePost";
import FeedCard from "../components/feed/FeedCard";

function FeedPage(){

const [posts,
setPosts] =
useState([]);

const fetchPosts =
async()=>{

try{

const token =
localStorage.getItem(
"token"
);

const res =
await axios.get(

"http://localhost:5000/api/posts",

{
headers:{
Authorization:
`Bearer ${token}`
}
}

);

setPosts(
res.data
);

}

catch(error){

console.log(error);

}

};

useEffect(()=>{

fetchPosts();

},[]);

return(



<div className="bg-gray-100 min-h-screen py-8">

    <div className="max-w-3xl mx-auto">

        <CreatePost fetchPosts={fetchPosts} />

        {posts.map(post=>(
            <FeedCard
                key={post._id}
                post={post}
                fetchPosts={fetchPosts}
            />
        ))}

    </div>

</div>



);

}

export default FeedPage;