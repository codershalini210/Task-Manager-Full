
import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function AllTask() {

    const apiUrl = import.meta.env.VITE_API_URL

    const [tasks, setTasks] = useState([])
    const [editId, setEditId] = useState(null)
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: ''
    })

    const [msg, setMsg] = useState('')

    // Get all tasks
    const allTask = async () => {
        try {
            const response = await axios.get(
                `${apiUrl}task/getAllTasks`
            )

            setTasks(response.data.data)

        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        allTask()
    }, [msg])

    // Edit task
    const editTask = (task) => {

        setEditId(task._id)

        setFormData({
            title: task.title,
            description: task.description,
            status: task.status
        })
    }

    // Handle input changes
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    // Cancel edit
    const cancelEdit = () => {
        setEditId(null)

        setFormData({
            title: '',
            description: '',
            status: ''
        })
    }

    // Update task
    const updateTask = async (taskId) => {
        try {

            const response = await axios.put(
                `${apiUrl}task/updateTask/${taskId}`,
                formData
            )

            const updatedTask = response.data.data

            setTasks(prevTasks =>
                prevTasks.map(task =>
                    task._id === taskId ? updatedTask : task
                )
            )

            cancelEdit()

        } catch (error) {
            console.log(error)
        }
    }

    // Delete task
    const DeleteTask = async (taskId) => {
        try {

            const confirmDelete = window.confirm(
                "Are you sure you want to delete this task?"
            )

            if (!confirmDelete) return

            const response = await axios.delete(
                `${apiUrl}task/deleteTask/${taskId}`
            )

            setTasks(prevTasks =>
                prevTasks.filter(task => task._id !== taskId)
            )

            setMsg(response.data.msg)

        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div>

            <h2>All Tasks</h2>

            <table border="1" cellPadding="10">

                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {tasks.map((task) => (

                        <tr key={task._id}>

                            <td>
                                {editId === task._id ?

                                    <input
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                    />

                                    : task.title
                                }
                            </td>

                            <td>
                                {editId === task._id ?

                                    <input
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                    />

                                    : task.description
                                }
                            </td>

                            <td>
                                {editId === task._id ?

                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="Completed">Completed</option>
                                        <option value="In Progress">In Progress</option>
                                    </select>

                                    : task.status
                                }
                            </td>

                            <td>

                                {editId === task._id ?

                                    <>
                                        <button
                                            onClick={() => updateTask(task._id)}
                                        >
                                            Update
                                        </button>

                                        <button onClick={cancelEdit}>
                                            Cancel
                                        </button>
                                    </>

                                    :

                                    <>
                                        <button
                                            onClick={() => editTask(task)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => DeleteTask(task._id)}
                                        >
                                            Delete
                                        </button>
                                    </>

                                }

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    )
}
