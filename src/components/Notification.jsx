import { useEffect, useState } from "react";

function Notification(){

const messages=[

"New workflow created",

"AI Model Updated",

"23 users joined",

"Analytics refreshed"

];

const[index,setIndex]=useState(0);

useEffect(()=>{

const timer=setInterval(()=>{

setIndex((prev)=>(prev+1)%messages.length);

},3000);

return()=>clearInterval(timer);

},[]);

return(

<div className="notification">

🔔 {messages[index]}

</div>

);

}

export default Notification;