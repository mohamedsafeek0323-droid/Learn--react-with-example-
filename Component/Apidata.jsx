import React, { useEffect, useState } from 'react'
import axios from "axios"
 function Apidata() {
 const [apidata,setApidata]=useState([])

const api=async()=>{
    try{
    let data = await axios.get("https://jsonplaceholder.typicode.com/users")
    setApidata(data.data)

    }catch(err){
console.log(err);

    }
    
}
useEffect(()=>{
api()
},[])

  return (
    <div>
    <button onClick={apidata}>api</button>
{apidata.map((item)=>(
    <>
    <div key={item.id}>
         <h1>{item.id}</h1>
    <h1>{item.name}</h1>
    </div>
   
    </>
))}
    </div>
  )
}
export default Apidata
