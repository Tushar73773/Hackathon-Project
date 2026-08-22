function WeakConcepts() {
  const concepts = [
    {
      name: "Python OOP",
      progress: 70,
    },
    {
      name: "SQL Joins",
      progress: 50,
    },
    {
      name: "Statistics",
      progress: 40,
    },
    {
      name: "Machine Learning",
      progress: 60,
    },
  ]

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 shadow-sm">

      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">
          Weak Concepts
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Topics that need more practice
        </p>
      </div>

      <div className="space-y-5">

        {concepts.map((concept) => (
          <div key={concept.name}>

            <div className="flex items-center justify-between mb-2">

              <span className="text-sm font-medium text-gray-700">
                {concept.name}
              </span>

              <span className="text-sm text-gray-500">
                {concept.progress}%
              </span>

            </div>

            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">

              <div
                className="h-full bg-blue-600 rounded-full transition-all duration-500"
                style={{ width: `${concept.progress}%` }}
              />

            </div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default WeakConcepts