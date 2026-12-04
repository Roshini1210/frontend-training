import React, { useState } from 'react'

function Counter() {

    const [count,setCount] = useState(0);
    const [mes,setMes] = useState("This is the initial Message");

    function inc(){
        setCount(count+1);
        setMes("The count has been incremented")
    }

    function dec(){
        setCount(count-1);
        setMes("The count has been decremented")
    }

    function reset(){
        setCount(0);
        setMes("The count has been reset")
    }

  return (
    <div>
        <h1>Count : {count}</h1>
        <h2>{mes}</h2>
        <button onClick={inc}>Incrememnt</button>
        <button onClick={dec}>Deccrememnt</button>
        <button onClick={reset}>Reset</button>
    </div>
  )
}

export default Counter