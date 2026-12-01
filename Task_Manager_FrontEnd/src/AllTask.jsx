import React from 'react'
import axios from 'axios'
import {useEffect,useState} from 'react'
export default function AllTask() {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [taskui,setTaskui] = React.useState()
  const [msg,setmsg] = useState("")
  let DeleteTask = async (taskId) => {
    try {
     let confirmDelete = window.confirm("Are you sure you want to delete this task?")
     if(!confirmDelete){
      return
     }
      let response = await axios.delete(`${apiUrl}task/deleteTask/${taskId}`)   
      alert(response.data.msg)
        setmsg(response.data.msg)
    }
    catch (error) {
      console.log(error)
    }   
    }

  let allTask = async () => {
    try {

     console.log(`${apiUrl}task/getAllTasks`)
    const response = await axios.get(`${apiUrl}task/getAllTasks`)
   
    console.log(response.data.data)
    let  ui = response.data.data.map((task)=>{
      return (
     <tr key={task._id}>
        <td>{task.title}</td>
        <td>{task.description}</td>
        <td>{task.status}</td>
       
        <td><button>Edit</button></td>
         <td><button onClick={()=>DeleteTask(task._id)}>Delete</button></td>
      </tr> 
     
        
      ) 
    })
    setTaskui(ui)
}
    catch (error) {
      console.log(error)
    }
  }
  useEffect(()=>{
    allTask()
  },[msg])
  return (
    <div>AllTask <br />
    {taskui}</div>
  )
}
