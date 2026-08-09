import React, { useState } from 'react'


const AddTask = ({onAddTask}) => {

  const [taskTittle, setTaskTittle] = useState('')
  const handleSubmit = () => {
    if(!taskTittle.trim()) return

    onAddTask(taskTittle)

    setTaskTittle('')
  }
  return (
    <div className='flex gap-6 justify-between items-center'>
      <input 
      type="text"
      value={taskTittle}
      className='rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 sm:w-xl lg:w-xl mb-6 '
      onChange={(event) => setTaskTittle(event.target.value)} 
      placeholder='Enter a task'
      />

      <button
      type='button'
      onClick={handleSubmit}
       className='rounded-xl bg-indigo-600
      hover:bg-indigo-700 px-6 py-3 text-white font-semibold mb-6'>
        + Add Task
      </button>
    </div>
  )
}

export default AddTask
