import React,{useState} from 'react'

 function Count() {
const [count ,setcount]=useState(0)

const addcount=()=>{
setcount(count+1)
}
const resetcount=()=>{
    setcount(0)
}

  return (

    <div> 
        <h1>card-{count}</h1>
        <button onClick={addcount}>count</button>
        <button onClick={resetcount}>reset</button>
    </div>
  )
}
export default Count;