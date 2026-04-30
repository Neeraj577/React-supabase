import React from 'react'
import {Plus} from "lucide-react"
import type { Todo } from "./models"

interface Props{
  todo:string;
  setTodo: React.Dispatch<React.SetStateAction<string>>;
  change:  (e: React.SubmitEvent)=> void;
}

const InputField:React.FC<Props> = ({todo, setTodo, change}) => {
  return (
    <form className='md:flex p-2 shadow-lg' onSubmit={change}>
        <input type="text" name="todo"
        value={todo}
        onChange={(e: React.ChangeEvent<HTMLInputElement>)=> setTodo(e.target.value)}
        placeholder='Enter a todo!' className='w-full p-3 bg-blue-200 rounded mt-4 mb-2'/>

        <button className='bg-rose-400 border border-green-300 flex items-center p-1 md:mt-4 w-full rounded-lg' type="submit"><Plus className='w-4 h-4' />Save</button>
    </form>
  )
}

export default InputField