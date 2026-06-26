import { useEffect, useState } from "react";

function Loader() {

  const [loading,setLoading]=useState(true);

  useEffect(()=>{

    const timer=setTimeout(()=>{

      setLoading(false);

    },1200);

    return ()=>clearTimeout(timer);

  },[]);

  if(!loading){

    return null;

  }

  return(

    <div className="loader">

      <h1>AI Platform</h1>

      <div className="loading-bar">

        <div className="loading-fill"></div>

      </div>

    </div>

  );

}

export default Loader;