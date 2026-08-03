import React,
{
useState
}
from "react";

import axios from "axios";

function ProfileImageUpload() {

const [image,
setImage] =
useState(null);

const uploadImage =
async ()=>{

try{

const token =
localStorage.getItem(
"token"
);

const formData =
new FormData();

formData.append(
"profileImage",
image
);

await axios.post(

"http://localhost:5000/api/profile/upload-image",

formData,

{
headers:{

Authorization:
`Bearer ${token}`

}
}

);

alert(
"Profile image uploaded"
);

window.location.reload();

}

catch(error){

console.log(error);

}

};

return(

<div className="space-y-4">

<input

type="file"

accept="image/*"

onChange={(e)=>
setImage(
e.target.files[0]
)
}

/>

<button

onClick={uploadImage}

className="
bg-green-600
text-white
px-6
py-2
rounded-lg
"

>

Upload Image

</button>

</div>

);

}

export default ProfileImageUpload;