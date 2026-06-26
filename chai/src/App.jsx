import { useState } from 'react'



function App() {
  let  [counter, setCounter] = useState(15);
  if(counter > 20 || counter < 0){
    setCounter(0);
  }

  const addValue =() =>{
    setCounter(counter + 1);
  }

  const removeValue =() =>{
    setCounter(counter - 1);
  }
   

  return (
    <>
    <h1 >chai aur react</h1>
    <p>counter value: {counter}</p>
    <button onClick ={addValue}>Add value{counter}</button>
    <button onClick ={removeValue}>Remove value{counter}</button>
    <p>footer: {counter}</p>


    </>
  )
}

export default App
