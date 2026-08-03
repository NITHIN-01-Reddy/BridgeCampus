import React,
{
useState
}
from "react";

import axios from "axios";

function ResumeUpload() {

const [resume,
setResume] =
useState(null);

const uploadResume =
async ()=>{

if(!resume){

alert(
"Select PDF file"
);

return;

}

try{

const token =
localStorage.getItem(
"token"
);

const formData =
new FormData();

formData.append(
"resume",
resume
);

await axios.post(

"http://localhost:5000/api/profile/upload-resume",

formData,

{
headers:{
Authorization:
`Bearer ${token}`
}
}

);

alert(
"Resume Uploaded Successfully"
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

accept=".pdf"

onChange={(e)=>
setResume(
e.target.files[0]
)
}

/>

<button

onClick={uploadResume}

className="
bg-purple-600
text-white
px-6
py-2
rounded-lg
"

>

Upload Resume

</button>

</div>

);

}

export default ResumeUpload;