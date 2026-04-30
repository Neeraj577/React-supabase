// import { useState } from 'react'

import { useState } from "react"
import InputField from "./components/InputField"
import TodoList from "./components/TodoList"
import type { Todo } from "./models"


const App:React.FC =()=>{
  const [todo, setTodo] = useState<string>("");
  const [work, setWork]= useState<Todo[]>([])
  
  const handleSubmit= (e: React.ChangeEvent<HTMLInputElement>)=>{
    e.preventDefault();
    if(todo){
      const newTodo = [...work, {todo, id: Date.now(), isComp:false}];
      setWork(newTodo);
    }

  }

  return (
    <div className="bg-blue-300 min-h-screen py-12 flex flex-col items-center">
      <div className="bg-blue-400 rounded-xl p-8 w-70% shadow-2xl">
      <span className="text-xl font-extrabold text-purple-900">Todo List with Streak!</span>
      
      <InputField todo={todo} setTodo={setTodo} change={handleSubmit}/>
      <TodoList work={work} setWork={setWork} />

      </div>

    </div>
  )
}

export default App
