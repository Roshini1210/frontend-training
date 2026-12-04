import React, { useState } from 'react'

function Toggle() {

    const [isVisible, setIsVisible] = useState(true);

    function handleOnClick()
    {
        setIsVisible((prev)=>!prev);
    }
  return (
    <div>
        <button onClick={handleOnClick}>
            {isVisible?"Hide" : "Show"}
        </button>
        {
            isVisible ? "Hi everyone, My name is Roshini M. I wanted to show up everyday, without wasting my potential and interest in computer science" : "";
        }
    </div>
  )
}

export default Toggle