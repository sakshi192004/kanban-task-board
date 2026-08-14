import React from 'react'
import TaskCard from '../Task/TaskCard'

const Column = ({ title, status, tasks, onDeleteTask, onMoveTask,onEditTask, }) => {
  const ColumnTasks = tasks.filter(
    (task) => task.status === status)
  return (
    <section className="rounded-2xl bg-white/80 p-5 shadow-lg backdrop-blur-sm">

      {/* Column Header */}
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">
          {title}
        </h2>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-600">
          {ColumnTasks.length}
        </span>
      </div>

      {/* Tasks will come here */}
      <div className="space-y-4">
        {ColumnTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDeleteTask={onDeleteTask}
            onMoveTask={onMoveTask}
             onEditTask={onEditTask}
          />
        ))}
      </div>

    </section>
  )
}

export default Column
