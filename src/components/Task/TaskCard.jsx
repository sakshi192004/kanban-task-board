import { useState } from 'react'

function TaskCard({
  task,
  onDeleteTask,
  onMoveTask,
  onEditTask,
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(task.title)

  // If an old task doesn't have priority,
  // use "medium" as the default priority.
  const priority = task.priority || 'medium'

  const priorityStyles = {
    high: 'border-red-400',
    medium: 'border-yellow-400',
    low: 'border-green-400',
  }

  const handleSave = () => {
    const trimmedTitle = editedTitle.trim()

    if (!trimmedTitle) return

    onEditTask(task.id, trimmedTitle)

    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditedTitle(task.title)
    setIsEditing(false)
  }

  return (
    <div
      className={`rounded-xl border-2 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
        priorityStyles[priority]
      }`}
    >

      {/* Task Title / Edit Input */}
      {isEditing ? (
        <input
          type="text"
          value={editedTitle}
          onChange={(event) => setEditedTitle(event.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
        />
      ) : (
        <h3 className="break-words font-semibold text-slate-800">
          {task.title}
        </h3>
      )}

      {/* Priority Badge */}
      <div className="mt-2">
        <span
          className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${
            priority === 'high'
              ? 'bg-red-100 text-red-700'
              : priority === 'medium'
                ? 'bg-yellow-100 text-yellow-700'
                : 'bg-green-100 text-green-700'
          }`}
        >
          {priority.charAt(0).toUpperCase() + priority.slice(1)}
        </span>
      </div>

      {/* Action Buttons */}
      <div className="mt-4 flex flex-wrap gap-2">

        {/* Edit Button */}
        {!isEditing && (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="rounded-lg bg-blue-100 px-3 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-200 active:scale-95"
          >
            Edit
          </button>
        )}

        {/* Save & Cancel Buttons */}
        {isEditing && (
          <>
            <button
              type="button"
              onClick={handleSave}
              className="rounded-lg bg-green-100 px-3 py-2 text-sm font-medium text-green-700 transition hover:bg-green-200 active:scale-95"
            >
              Save
            </button>

            <button
              type="button"
              onClick={handleCancel}
              className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200 active:scale-95"
            >
              Cancel
            </button>
          </>
        )}

        {/* Move & Delete Buttons */}
        {!isEditing && (
          <>
            {/* Move to To Do */}
            {task.status !== 'todo' && (
              <button
                type="button"
                onClick={() => onMoveTask(task.id, 'todo')}
                className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200 active:scale-95"
              >
                ← To Do
              </button>
            )}

            {/* Move to In Progress */}
            {task.status !== 'in-progress' && (
              <button
                type="button"
                onClick={() =>
                  onMoveTask(task.id, 'in-progress')
                }
                className="rounded-lg bg-indigo-100 px-3 py-2 text-sm font-medium text-indigo-700 transition hover:bg-indigo-200 active:scale-95"
              >
                In Progress
              </button>
            )}

            {/* Move to Done */}
            {task.status !== 'done' && (
              <button
                type="button"
                onClick={() => onMoveTask(task.id, 'done')}
                className="rounded-lg bg-green-100 px-3 py-2 text-sm font-medium text-green-700 transition hover:bg-green-200 active:scale-95"
              >
                Done →
              </button>
            )}

            {/* Delete Button */}
            <button
              type="button"
              onClick={() => onDeleteTask(task.id)}
              className="rounded-lg bg-red-100 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-200 active:scale-95"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default TaskCard