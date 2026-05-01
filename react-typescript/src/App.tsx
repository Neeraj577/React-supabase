// import { useState } from 'react'

import { useState } from "react"
import InputField from "./components/InputField"
import TodoList from "./components/TodoList"
import {toast, ToastContainer} from "react-toastify"
import type { Todo } from "./models"


const App:React.FC =()=>{
  const [todo, setTodo] = useState<string>("");
  const [work, setWork]= useState<Todo[]>([])
  
  const handleSubmit= (e: React.SubmitEvent)=>{
    e.preventDefault();
    if(todo){
      const newTodo = [...work, {todo, id: Date.now(), isComp:false}];
      setWork(newTodo);
      toast.success("Todo Added!")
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
