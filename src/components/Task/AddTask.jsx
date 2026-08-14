import React, { useState } from 'react'


const AddTask = ({ onAddTask }) => {

  const [taskTittle, setTaskTittle] = useState('')
  const [priority, setPriority] = useState('medium')
  const handleSubmit = () => {
    if (!taskTittle.trim()) return

    onAddTask(taskTittle, priority)

    setTaskTitle('')
    setPriority('medium')
  }

  return (
    <div className='flex flex-col  gap-6 justify-between items-center'>

      <div className='flex flex-col lg:flex-row'>
        <input
          type="text"
          value={taskTittle}
          className='rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 sm:w-2xl lg:w-3xl mb-6 '
          onChange={(event) => setTaskTittle(event.target.value)}
          placeholder='Enter a task'
        />
        <select
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
          className="rounded-xl border border-slate-200 bg-indigo-400 px-5 mb-6 ml-2 py-3 text-sm text-white font-semibold outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 "
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

      </div>


      <button
        type='button'
        onClick={handleSubmit}
        className='rounded-xl bg-indigo-600
      hover:bg-indigo-700 px-6 py-3 text-white font-semibold mb-6   md:w-50 lg:w-60'>
        + Add Task
      </button>
    </div>
  )
}

export default AddTask
