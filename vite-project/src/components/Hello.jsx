import React, { useState } from 'react';

const Hello = () => {
  const [message, setMessage] = useState("");

  const handleClick = () => {
    setMessage("Button Clicked");
  };
return (
    <div>
      <button onClick={handleClick}>Click ME</button>
      <p id="demo">{message}</p>
    </div>
  );
};

export default Hello;   
