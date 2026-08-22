function LearningPath() {
  const topics = [
    {
      name: "Python Basics",
      status: "Completed",
      icon: "✓",
    },
    {
      name: "NumPy & Pandas",
      status: "Completed",
      icon: "✓",
    },
    {
      name: "Machine Learning",
      status: "In Progress",
      icon: "→",
    },
    {
      name: "Deep Learning",
      status: "Locked",
      icon: "🔒",
    },
  ]

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 shadow-sm">

      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">
          AI Learning Path
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Follow your personalized learning journey
        </p>
      </div>

      <div className="space-y-4">

        {topics.map((topic, index) => (
          <div
            key={topic.name}
            className="flex items-center gap-4"
          >

            <div className="flex flex-col items-center">

              <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-semibold">
                {topic.icon}
              </div>

              {index !== topics.length - 1 && (
                <div className="w-px h-8 bg-gray-200 mt-2" />
              )}

            </div>

            <div className="flex-1">

              <h3 className="font-semibold text-gray-800">
                {topic.name}
              </h3>

              <p className="text-sm text-gray-500">
                {topic.status}
              </p>

            </div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default LearningPath