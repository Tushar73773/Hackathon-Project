function RecentActivity() {
  const activities = [
    {
      icon: "✓",
      title: "Completed Python Lab",
      time: "2 hours ago",
    },
    {
      icon: "📝",
      title: "Submitted SQL Assignment",
      time: "5 hours ago",
    },
    {
      icon: "→",
      title: "Started Machine Learning",
      time: "Yesterday",
    },
    {
      icon: "🏆",
      title: "Reached a 7 day streak",
      time: "Yesterday",
    },
  ]

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 shadow-sm">

      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">
          Recent Activity
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Your latest learning activities
        </p>
      </div>

      <div className="space-y-5">

        {activities.map((activity) => (
          <div
            key={activity.title}
            className="flex items-center gap-4"
          >

            <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
              {activity.icon}
            </div>

            <div className="flex-1">
              <p className="text-sm font-medium text-gray-800">
                {activity.title}
              </p>

              <p className="text-xs text-gray-500 mt-1">
                {activity.time}
              </p>
            </div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default RecentActivity