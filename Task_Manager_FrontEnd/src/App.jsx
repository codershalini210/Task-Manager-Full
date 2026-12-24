import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import AllTask from './AllTask'
import AddTask from './AddTask'
import Counter from './Counter'
import {useSelector} from "react-redux"
function App() {

  const count = useSelector((store)=>store.counter.value)
  return (
    <>
    no of items :  {count}
   <Counter></Counter>
    {/* <AddTask></AddTask> */}
   
    </>
  )
}

export default App
