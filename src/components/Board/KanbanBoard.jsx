import React, { useState } from 'react'
import Column from './Column'
import AddTask from '../Task/AddTask'
const KanbanBoard = () => {

  const [tasks, setTasks] = useState([])
  const handleAddTask = (taskTitle) => {
    const newTask = {
      id: Date.now(),
      title: taskTitle,
      status: 'todo',
    }
    setTasks((currentTasks) => [...currentTasks, newTask])
  }

  return (
    <div>

      <AddTask onAddTask={handleAddTask} />
      <div className='grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6'>
        <Column title="To Do" status="todo" tasks={tasks} />

        <Column title="In Progress"  status="in-progress" tasks={tasks} />
        <Column title="Done"  status="done" tasks={tasks} />
      </div>
    </div>
  )
}

export default KanbanBoard
