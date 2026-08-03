import React from "react";

function NotificationCard({

notification,

markRead,

deleteItem

}){

return(

<div className="bg-white shadow rounded-xl p-4 mb-4">

<div className="flex justify-between">

<div>

<h3 className="font-bold">

{notification.senderName}

</h3>

<p>

{notification.message}

</p>

<p className="text-sm text-gray-500">

{new Date(
notification.createdAt
).toLocaleString()}

</p>

</div>

<div className="space-x-2">

{

!notification.isRead && (

<button

onClick={()=>markRead(notification._id)}

className="bg-blue-500 text-white px-3 py-1 rounded"

>

Read

</button>

)

}

<button

onClick={()=>deleteItem(notification._id)}

className="bg-red-500 text-white px-3 py-1 rounded"

>

Delete

</button>

</div>

</div>

</div>

);

}

export default NotificationCard;