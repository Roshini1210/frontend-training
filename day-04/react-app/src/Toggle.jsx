import  { useState } from 'react'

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
            isVisible && <p>Hi everyone, My name is Roshini M. I wanted to show up everyday, without wasting my potential and interest in computer science</p>
        }
    </div>
  )
}

export default Toggle