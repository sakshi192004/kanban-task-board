import React, {  useEffect, useState } from 'react'
import Column from './Column'
import AddTask from '../Task/AddTask'
const KanbanBoard = () => {

  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem('kanban-tasks')

  return savedTasks ? JSON.parse(savedTasks) : []
})

const [searchTerm, setSearchTerm] = useState('')

useEffect(() => {
  localStorage.setItem('kanban-tasks', JSON.stringify(tasks))
}, [tasks])
  const handleAddTask = (taskTitle, priority) => {
    const newTask = {
      id: Date.now(),
      title: taskTitle,
      status: 'todo',
      priority: priority,
    }
    setTasks((currentTasks) => [...currentTasks, newTask])
  }

  const handleDeleteTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId)
    )
  }

  const handleMoveTask = (taskId, newStatus) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, status: newStatus }
          : task
      )
    )
  }

  const handleEditTask = (taskId, updatedTitle) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, title: updatedTitle }
          : task
      )
    )
  }
  const filteredTasks = tasks.filter((task) =>
  task.title.toLowerCase().includes(searchTerm.toLowerCase())
)

  return (
    <div>
      <div className="mb-6">
  <input
    type="text"
    placeholder="Search tasks..."
    value={searchTerm}
    onChange={(event) => setSearchTerm(event.target.value)}
    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
  />
</div>
      <AddTask onAddTask={handleAddTask} />
      <div className='grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6'>
        <Column
          title="To Do"
          status="todo"
          tasks={filteredTasks}
          onDeleteTask={handleDeleteTask}
          onMoveTask={handleMoveTask}
          onEditTask={handleEditTask}
        />


        <Column
          title="In Progress"
          status="in-progress"
          tasks={filteredTasks}
          onDeleteTask={handleDeleteTask}
          onMoveTask={handleMoveTask}
          onEditTask={handleEditTask}
        />

        <Column
          title="Done"
          status="done"
          tasks={filteredTasks}
          onDeleteTask={handleDeleteTask}
          onMoveTask={handleMoveTask}
          onEditTask={handleEditTask}
        />
      </div>
    </div>
  )
}

export default KanbanBoard
