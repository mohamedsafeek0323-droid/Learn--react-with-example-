import React, { useState } from 'react'

 function Show() {
    const [showitem,setshowitem]=useState(false)

const showthe=()=>{
    setshowitem(true)
}
 const hideitem=()=>{
    setshowitem(false)
 }
  return (
    <div>
<button onClick={showthe}>Show</button>
<button onClick={hideitem}>hide</button>
{showitem && <h1>Hello developer</h1>}


    
    </div>
  )
}
export default Show