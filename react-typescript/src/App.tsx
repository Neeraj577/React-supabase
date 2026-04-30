// import { useState } from 'react'

import InputField from "./components/InputField"


const App:React.FC =()=>{
  // const [count, setCount] = useState(0)

  return (
    <div className="bg-blue-300 min-h-screen flex flex-col">
      <div className="text-xl font-extrabold mt-20 text-purple-900">Todo List with Streak!</div>
      <InputField />

    </div>
  )
}

export default App
