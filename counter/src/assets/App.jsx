import React from 'react'
import { useState } from 'react'

const App = () => {
      const[additem,Setadditem]=useState(0)
   
    const addvalue=()=>{
    let result=additem+1
    Setadditem(result)
    }
    const remove=()=>{
        Setadditem(additem-1)
    }

  return (
    <div>
        <h2>score:{additem}</h2>
        <button onClick={addvalue}>Add : {additem}</button>
        <br/>
        <br/>
        <button onClick={remove}>Remove Value</button>
    </div>
  )
}

export default App