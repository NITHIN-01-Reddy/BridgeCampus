import React,
{
useEffect,
useState
}
from "react";

import axios from "axios";

function CourseRecommendations(){

const [courses,
setCourses] =
useState([]);

useEffect(()=>{

fetchCourses();

},[]);

const fetchCourses =
async()=>{

try{

const token =
localStorage.getItem(
"token"
);

const res =
await axios.get(

"http://localhost:5000/api/recommendations/courses",

{
headers:{
Authorization:
`Bearer ${token}`
}
}

);

setCourses(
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

AI Course Recommendations

</h1>

<div className="grid md:grid-cols-2 gap-6">

{

courses.map(

(item)=>(

<div
key={
item.course._id
}
className="
bg-white
p-6
rounded-xl
shadow
"
>

<h2 className="text-xl font-bold">

{
item.course.title
}

</h2>

<p>

{
item.course.description
}

</p>

<p>

Category:
{" "}
{
item.course.category
}

</p>

<p>

Match Score:
{" "}
{
item.score
}

</p>

</div>

)

)

}

</div>

</div>

);

}

export default CourseRecommendations;