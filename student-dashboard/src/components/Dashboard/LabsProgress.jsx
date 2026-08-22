function LabsProgress() {
  const completed = 14
  const total = 20
  const progress = (completed / total) * 100

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">

      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">
          Labs Progress
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Keep practicing with hands-on labs
        </p>
      </div>

      <div className="flex items-center justify-center py-4">

        <div className="relative w-36 h-36">

          <svg
            className="w-full h-full -rotate-90"
            viewBox="0 0 100 100"
          >

            {/* Background circle */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="currentColor"
              strokeWidth="10"
              className="text-gray-100"
            />

            {/* Progress circle */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="currentColor"
              strokeWidth="10"
              strokeLinecap="round"
              className="text-blue-600"
              strokeDasharray={`${progress * 2.51} 251`}
            />

          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">

            <span className="text-2xl font-bold text-gray-900">
              {completed}/{total}
            </span>

            <span className="text-xs text-gray-500">
              Completed
            </span>

          </div>

        </div>

      </div>

      <p className="text-center text-sm text-gray-500">
        {total - completed} labs remaining
      </p>

    </div>
  )
}

export default LabsProgress