import KanbanBoard from './components/Board/KanbanBoard'
import React from 'react'

const App = () => {
  return (
    <main className="min-h-screen bg-linear-to-br from-blue-300 via-indigo-200 to-pink-200 px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10 flex flex-col  items-center">
      <h1 className='mb-3  text-2xl font-bold text-slate-100  sm:text-4xl lg:text-6xl bg-blue-700 rounded-2xl p-6'>Kanban Task Board</h1>
      <p className='mb-8 font-semibold text-slate-800 text-sm sm:text-xl lg:text-2xl text-center'> Organize your daily tasks and monitor your progress <br /> across every stage of your workflow. ⭐</p>

      <KanbanBoard />
    </main>
  )
}

export default App
