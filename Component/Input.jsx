import React, { useState } from 'react';

function Input() {
  const [name, setname] = useState("");
  const [submitname, setsubmit] = useState("");

  const handlename = (e) => {
    setname(e.target.value);
  };

  const handlesumbit = () => {
    setsubmit(name);
  }


  const restname =()=>{
    setname('')
    setsubmit("")
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={handlename}
      />

      <button onClick={handlesumbit}>SUBMIT</button>
      <button onClick={restname}>reset</button>

      <h1>{submitname}</h1>
    </div>
  );
}

export default Input;