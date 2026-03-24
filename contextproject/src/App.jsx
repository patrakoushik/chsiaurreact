import React, { useState } from 'react'
import { TodoProvider } from './contexts/Todocontent'

const App = () => {
  const [todos,Settodo]=useState([])
  const addTodo=(todo)=>{
    Settodo((pre)=>{[{id:Date.now(),...todo},...pre]})

  }
  const updateTodo=(id,todo)=>{
    Settodo((pre)=>pre.map((pretodo)=> (pretodo.id===id ? todo:pretodo)))

  }
  const deleteTodo=(id)=>{
    Settodo((pre)=>pre.filter((todo)=>(todo.id !== id)))
  }
  const tagleComplet=(id)=>{
    Settodo((pre)=>pre.map((pretodo)=>pretodo===id?{...pretodo,completed:!pretodo.completed}:pretodo))
  }
  return (
   <TodoProvider value={{todos,addTodo,deleteTodo,updateTodo,tagleComplet}}>
  <div className="bg-[#172842] min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                        {/* Todo form goes here */} 
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        {/*Loop and Add TodoItem here */}
                    </div>
                </div>
            </div>
   </TodoProvider>
  )
}

export default App