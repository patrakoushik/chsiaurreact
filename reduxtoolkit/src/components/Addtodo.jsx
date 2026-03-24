import React, { useState } from 'react';
import { useDispatch } from "react-redux";
import { addtodo } from '../feature/todo/todoSlice';
// import { addTodo } from '../features/todoSlice';

const Addtodo = () => {
    const [input, setInput] = useState("");
    const dispatch = useDispatch();

    const addHandler=(e)=>{
        e.preventDefault();
        dispatch(addtodo(input))
        setInput('')
    }
    

    return (
        <div className="flex justify-center mt-10">
            <form 
                onSubmit={addHandler}
                className="flex gap-3 bg-white p-4 rounded-2xl shadow-lg"
            >
                <input
                    type="text"
                    placeholder="Enter todo..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="border border-gray-300 px-4 py-2 rounded-xl outline-none focus:ring-2 focus:ring-blue-400 w-64"
                />
                <button
                    type="submit"
                    className="bg-blue-500 text-white px-5 py-2 rounded-xl hover:bg-blue-600 transition"
                >
                    Add
                </button>
            </form>
        </div>
    );
};

export default Addtodo;