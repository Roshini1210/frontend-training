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
    </div>
  )
}

export default Toggle