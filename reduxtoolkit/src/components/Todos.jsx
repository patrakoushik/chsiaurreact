import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removetodo } from '../feature/todo/todoSlice';

const Todos = () => {
    const todoitem = useSelector((state) => state.todo.todos);
    const dispatch = useDispatch();

    return (
        <div className="flex flex-col items-center mt-10">
            <h1 className="text-2xl font-bold mb-4">TODOS</h1>

            <ul className="w-80 space-y-3">
                {todoitem.map((todo) => (
                    <li
                        key={todo.id}
                        className="flex justify-between items-center bg-white shadow-md px-4 py-2 rounded-xl"
                    >
                        <span className="text-gray-800">{todo.text}</span>

                        <button
                            onClick={() => dispatch(removetodo(todo.id))}
                            className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
                        >
                            X
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Todos;