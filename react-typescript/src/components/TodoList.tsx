import React from 'react'

interface Props{
    work: Todo[];
    setWork: React.Dispatch<React.SetStateAction<Todo[]>>;



}
const TodoList: React.FC<Props> = ({setWork, work}) => {
  return (
    <>
    {work.map(i=> 
    <div key={i.id} className='mt-5 bg-zinc-500 rounded p-2 text-white font-medium'>
        <div className='bg-white'>
            
                
                <p className='text-black' >{i.todo}</p>
                
        </div>
    </div>
    )}
    </>
  )
}

export default TodoList