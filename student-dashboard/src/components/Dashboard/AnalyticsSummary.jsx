function AnalyticsSummary() {
  const stats = [
    {
      title: "Average Score",
      value: "82%",
      change: "+6%",
      icon: "🎯",
    },
    {
      title: "Assignments Completed",
      value: "8",
      change: "+2 this week",
      icon: "📝",
    },
    {
      title: "Labs Completed",
      value: "14",
      change: "+3 this week",
      icon: "🧪",
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm"
        >

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-gray-500">
                {stat.title}
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mt-2">
                {stat.value}
              </h3>

              <p className="text-sm text-green-600 mt-1">
                {stat.change}
              </p>
            </div>

            <div className="w-11 h-11 rounded-lg bg-blue-50 flex items-center justify-center text-xl">
              {stat.icon}
            </div>

          </div>

        </div>
      ))}

    </div>
  )
}

export default AnalyticsSummary