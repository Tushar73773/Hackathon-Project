function StatCard({ title, value, subtitle, icon }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm text-gray-500">
            {title}
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mt-2">
            {value}
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            {subtitle}
          </p>
        </div>

        <div className="w-11 h-11 rounded-lg bg-blue-50 flex items-center justify-center text-xl">
          {icon}
        </div>

      </div>

    </div>
  )
}

export default StatCard