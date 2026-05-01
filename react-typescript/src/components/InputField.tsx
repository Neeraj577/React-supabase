import React, { useEffect } from 'react'
import {Plus} from "lucide-react"


interface Props{
  todo:string;
  setTodo: React.Dispatch<React.SetStateAction<string>>;
  change:  (e: React.SubmitEvent)=> void;
}


const InputField:React.FC<Props> = ({todo, setTodo, change}) => {
  return (
    <form className='flex p-2 shadow-lg gap-2 ' onSubmit={change}>
        <input type="text" name="todo"
        value={todo}
        onChange={(e: React.ChangeEvent<HTMLInputElement>)=> setTodo(e.target.value)}
        placeholder='Enter a todo!' 
        className='flex-1  p-3 bg-blue-200 rounded'/>

        <button 
        className='bg-rose-400 border flex items-center p-1 rounded-lg ' type="submit"><Plus className='w-4 h-4' />Save</button>
    </form>
  )
}

export default InputField