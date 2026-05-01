// import { useState } from 'react'

import { useEffect, useState } from "react"
import InputField from "./components/InputField"
import TodoList from "./components/TodoList"
import {toast, ToastContainer} from "react-toastify"
import type { Todo } from "./models"
import { supabase } from "./utils/supabase";

const App:React.FC =()=>{
  const [todo, setTodo] = useState<string>("");
  const [work, setWork]= useState<Todo[]>([])
  
  useEffect(() => {
        async function getTodos() {
          const { data, error } = await supabase
            .from('works')
            .select('*');
          
    
          if (data) {
           setWork(data);
           console.log(data);
          }
            if (error) {
              console.error(error);
              return;
            }
      }
    
        getTodos();
    }, [])

  const handleSubmit= async (e: React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    if(!todo.trim()) return;
    const {data, error} = await supabase
    .from("works").insert([{todo:todo,},])
    .select();

    if (error) {
      console.error(error);
      return;
    }

    if(data){
      const formatted = data.map((item: any)=>({
        id:item.id,
        todo: item.todo,
        isComp: item.is_comp,
      }))
      setWork(prev => [...prev, ...formatted])
      toast.success("Todo Added")
      setTodo("");
    }

  }

  return (
    <div className="bg-blue-300 min-h-screen py-8 flex flex-col items-center justify-center">
      <div className="bg-blue-400 rounded-xl p-4 shadow-2xl w-10/12">
      <span className="text-xl font-extrabold text-purple-900">Todo List with Streak!</span>
      
      <InputField todo={todo} setTodo={setTodo} change={handleSubmit}/>
      <TodoList work={work} setWork={setWork} />

      </div>
    <ToastContainer />
    
    </div>
  )
}

export default App
