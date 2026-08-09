function TaskCard({ task }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="font-semibold text-slate-800">
        {task.title}
      </h3>
    </div>
  )
}

export default TaskCard