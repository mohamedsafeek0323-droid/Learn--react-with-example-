import React from 'react'
import {useForm}from "react-hook-form"
function Form() {
 const {handleSubmit,register}=useForm()

  return (
    <>

<form>
    <div className='name'>
                 <label>Name:</label>
                 <input type='text' placeholder='enter your name'
              
                 />
</div>
    
   <button>submit</button> 
</form>
    
    </>
  )
}
export default  Form
