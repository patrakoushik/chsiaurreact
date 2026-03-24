import {useContext,createContext} from "react";
export const Todocontent=createContext({
 todos:[
    {
        id:1,
        todo:"todomsg",
        completed:false
    }
 ],
 addTodo:()=>{},
 updateTodo:(id,todo)=>{},
 deleteTodo:(id)=>{},
 tagleComplet:(id)=>{}

})
export const TodoProvider=Todocontent.Provider
export  default function useTodo(){
    return useContext(Todocontent)
}