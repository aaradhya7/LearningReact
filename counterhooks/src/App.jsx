import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // hooks
 // this is used to update every varabible or anything in whole ui
  let [count, setCounter] = useState(17)
  //let c=10
  const add =() =>{
    if(count<21){
    console.log("value: ",count)
    setCounter(count+1)
    setCounter(count+1)
    setCounter(count+1)
  }
}
  const remove=() =>{
    if(count>0){
      setCounter(count-1);
    }
  }
  return (
    <>
    <h1>{count}</h1>
    <button
    onClick={add}>add </button>
    <button
    onClick={remove}>remove</button>
    </>
  )
}

export default App
