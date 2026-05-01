import React from 'react'
import type { Todo } from "../models"
import { Trash2 } from 'lucide-react';

interface Props{
    work: Todo[];
    setWork: React.Dispatch<React.SetStateAction<Todo[]>>;



}
const TodoList: React.FC<Props> = ({setWork, work}) => {
    const handledel=(id: number)=>{
        const filList = work.filter((i)=> i.id !== id);
        setWork(filList);
    }
  return (
    <>
    {work.map(i=> 
    <div key={i.id} className='mt-5 bg-zinc-500 rounded p-2 text-white font-medium'>
        <div className='bg-white '> 
                <p className='text-black flex items-center justify-between'> &nbsp;&nbsp;{i.todo}<Trash2 className='w-4 h-4' onClick={()=>handledel(i.id)}/></p>
                
        </div>
    </div>
    )}
    </>
  )
}

export default TodoList