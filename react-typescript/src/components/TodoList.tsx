import React, { useState } from 'react'
import type { Todo } from "../models"

import { CheckCheck, PenLineIcon, Trash2 } from 'lucide-react';

interface Props{
    work: Todo[];
    setWork: React.Dispatch<React.SetStateAction<Todo[]>>;



}
const TodoList: React.FC<Props> = ({setWork, work}) => {
  const [editId, setEditId] = useState<number | null>(null)
  const [editText, setEditText] = useState<string>("")

    const handledel=(id: number)=>{
        const filList = work.filter((i)=> i.id !== id);
        setWork(filList);
    }
    const handleCLick=(id: number)=>{
      setWork(prev => 
        prev.map(item =>
        item.id === id ? {...item, isComp: !item.isComp}: item))
    }
    const completed = work.reduce((acc, item)=>{

      return acc +(item.isComp ? 1 :0)
    }, 0)
    const hanldeEdit= (id:number, currentTodo: string)=>{
      setEditId(id);
      setEditText(currentTodo);
    }
    const handleSave = (id: number) => {
      setWork(prev =>
        prev.map(item =>
          item.id === id ?{
            ...item, todo: editText
          } : item))
          setEditId(null);
    };
  return (
    <>
    {work.map(i=> 
    <div key={i.id} className='mt-5 bg-zinc-500 rounded p-2 text-white font-medium'>
        <div className='bg-white '> 
          { editId===i.id ? (
              <div className="flex items-center justify-between px-2">
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="text-black border px-1"
              />
              <button
                onClick={() => handleSave(i.id)}
                className="text-green-500 ml-2"
              >
                Save
              </button>
            </div>
          ): (
          <div className='flex flex-col gap-1'>
            <p className={`${!i.isComp?"text-black":"text-green-200"} flex items-center justify-between`}
            > &nbsp;&nbsp;{i.todo}<span>{i.id}</span>
            <br/>

            <span className='flex px-5 gap-7'>
            <Trash2 className='w-4 h-4 cursor-pointer' onClick={()=>handledel(i.id)}/>
            <PenLineIcon className='w-4 h-4 cursor-pointer' onClick={()=>hanldeEdit(i.id, i.todo)}/>
            <CheckCheck className='w-4 h-4 cursor-pointer' onClick={()=>handleCLick(i.id)} />
            </span>
            </p>
            <div>
              <p className='bg-black'><span></span></p>
            </div>
          </div>  
          )}
                
        </div>
        
    </div>
    )}
    <p className='p-2 border rounded-xl bg-white-50 text-amber-300 flex justify-center'>There are total: {completed}/{work.length} Works</p>
    </>
  )
}

export default TodoList