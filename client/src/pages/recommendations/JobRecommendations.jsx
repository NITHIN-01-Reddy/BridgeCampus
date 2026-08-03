import React,{
useEffect,
useState
}
from "react";

import axios from "axios";

function JobRecommendations(){

const [jobs,
setJobs] =
useState([]);

useEffect(()=>{

fetchJobs();

},[]);

const fetchJobs =
async ()=>{

try{

const token =
localStorage.getItem(
"token"
);

const res =
await axios.get(

"http://localhost:5000/api/recommendations/jobs",

{
headers:{
Authorization:
`Bearer ${token}`
}
}

);

setJobs(
res.data
);

}

catch(error){

console.log(error);

}

};

return(

<div className="p-8">

<h1 className="text-3xl font-bold mb-8">

AI Job Recommendations

</h1>

<div className="grid md:grid-cols-2 gap-6">

{

jobs.map(

(item)=>(

<div
key={item.job._id}
className="
bg-white
p-6
rounded-xl
shadow
"
>

<h2 className="text-xl font-bold">

{item.job.title}

</h2>

<p>

{item.job.company}

</p>

<p>

Skills:
{" "}
{item.job.skills}

</p>

<p>

Match Score:
{" "}
{item.score}

</p>

<a
href={
item.job.applyLink
}
target="_blank"
rel="noreferrer"
>

<button
className="
mt-4
bg-green-600
text-white
px-4
py-2
rounded-lg
"
>

Apply

</button>

</a>

</div>

)

)

}

</div>

</div>

);

}

export default JobRecommendations;