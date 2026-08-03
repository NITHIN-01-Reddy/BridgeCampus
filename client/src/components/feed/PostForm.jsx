import React,
{
useState
}
from "react";

import axios from "axios";

function PostForm({
fetchPosts
}){

const [content,
setContent] =
useState("");

const createPost =
async()=>{

try{

const token =
localStorage.getItem(
"token"
);

await axios.post(

"http://localhost:5000/api/posts",

{
content
},

{
headers:{
Authorization:
`Bearer ${token}`
}
}

);

setContent("");

fetchPosts();

}

catch(error){

console.log(error);

}

};

return(

<div className="bg-white p-6 rounded-xl shadow">

<textarea

value={content}

onChange={(e)=>
setContent(
e.target.value
)
}

placeholder="Share something..."

className="
w-full
border
p-4
rounded-lg
"

/>

<button

onClick={createPost}

className="
mt-4
bg-blue-600
text-white
px-6
py-2
rounded-lg
"

>

Post

</button>

</div>

);

}

export default PostForm;