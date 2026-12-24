import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {increment, decrement, incrementByAmount} from './counterSlice'
export default function Counter() {
    const dispatch = useDispatch()
    const count=useSelector((store)=>store.counter.value)
  return (
    <div><h1>Counter :{count} </h1>
    <div className="flex gap-2">
       <input type="button" value="-" onClick={()=>
        dispatch(decrement())} />
       
        <input type="button" value="+" 
        onClick={()=>dispatch(increment())} />

        <input type="button" value="+5" onClick={
            ()=>dispatch(incrementByAmount(5))}/>
        
        </div></div>
  )
}
