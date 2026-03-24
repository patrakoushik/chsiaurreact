import React, { useState } from 'react'

const App = () => {
  const [color,Setcolor]=useState('olive')
  const Redcolor=()=>{
    Setcolor('red')
  }
  const Greencolor=()=>{
    Setcolor('green')
  }
  const Pinkcolor=()=>{
    Setcolor('pink')
  }
  const Bluecolor=()=>{
    Setcolor('blue')
  }
  return (
    <div className='w-full h-screen duration-200 ' style={{backgroundColor:color}}>
      <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'> 
        <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-2 py-3 rounded-2xl'>
          <button className='py-4 rounded-full px-4 outline-none bg-red-500' onClick={Redcolor}>Red</button>
        <button className='bg-green-400 py-4 rounded-full px-4 outline-none' onClick={Greencolor}>Green</button>
        <button className='bg-pink-400 py-4 rounded-full px-4 outline-none' onClick={Pinkcolor}>Pink</button>
        <button className='bg-blue-700 py-4 rounded-full px-4 outline-none' onClick={Bluecolor}>Blue</button>
        
        </div>

      </div>
      
    </div>
  )
}

export default App