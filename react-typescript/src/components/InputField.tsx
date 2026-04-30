import React from 'react'

const InputField:React.FC = () => {
  return (
    <form className='md:flex p-2 w-90%'>
        <input type="text" placeholder='Enter a todo!' className='w-full p-2'/>
        <button className='p-1 bg-rose-400 border border-green-300' type="submit">Save</button>
    </form>
  )
}

export default InputField