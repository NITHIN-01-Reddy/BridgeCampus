import React,{
useEffect,
useState
} from "react";

import{

FaBell

}from "react-icons/fa";

import{

getNotifications

}

from "../../services/notificationService";

function NotificationBell(){

const[count,setCount]=
useState(0);

const load=async()=>{

const data=
await getNotifications();

const unread=

data.filter(

n=>!n.isRead

).length;

setCount(unread);

};

useEffect(()=>{

load();

},[]);

return(

<div className="relative">

<FaBell
size={24}
/>

{

count>0 && (

<span

className="
absolute
-top-2
-right-2
bg-red-600
text-white
rounded-full
text-xs
px-2
"

>

{count}

</span>

)

}

</div>

);

}

export default NotificationBell;