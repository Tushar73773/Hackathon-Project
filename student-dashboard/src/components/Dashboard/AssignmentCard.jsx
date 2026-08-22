import { useState } from "react"

function AssignmentCard({
  title,
  subject,
  dueDate,
  progress,
  status,
}) {
  const [started, setStarted] = useState(false)

  const handleAction = () => {
    setStarted(true)
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">

      {/* Header */}
      <div className="flex items-start justify-between gap-4">

        <div>
          <p className="text-sm text-blue-600 font-medium">
            {subject}
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-1">
            {title}
          </h3>
        </div>

        <span
          className={`text-xs font-medium px-2.5 py-1 rounded-full ${
            status === "Completed"
              ? "bg-green-50 text-green-600"
              : "bg-yellow-50 text-yellow-600"
          }`}
        >
          {status}
        </span>

      </div>

      {/* Due Date */}
      <p className="text-sm text-gray-500 mt-4">
        Due: {dueDate}
      </p>

      {/* Progress */}
      <div className="mt-4">

        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-500">
            Progress
          </span>

          <span className="font-medium text-gray-700">
            {progress}%
          </span>
        </div>

        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

      </div>

      {/* Action */}
      <div className="mt-5">

        {started ? (
          <button
            className="w-full py-2.5 rounded-lg bg-green-50 text-green-700 font-medium"
          >
            ✓ Assignment Opened
          </button>
        ) : (
          <button
            onClick={handleAction}
            className="w-full py-2.5 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
          >
            {status === "Completed"
              ? "View Assignment"
              : "Continue Assignment"}
          </button>
        )}

      </div>

    </div>
  )
}

export default AssignmentCard