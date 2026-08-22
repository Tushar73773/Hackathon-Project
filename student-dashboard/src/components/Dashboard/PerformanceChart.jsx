import { useState } from "react"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

function PerformanceChart() {
  const [period, setPeriod] = useState("7 Days")

  const chartData = {
    "7 Days": [
      { day: "Mon", score: 65 },
      { day: "Tue", score: 72 },
      { day: "Wed", score: 68 },
      { day: "Thu", score: 78 },
      { day: "Fri", score: 82 },
      { day: "Sat", score: 88 },
      { day: "Sun", score: 92 },
    ],

    "30 Days": [
      { day: "Week 1", score: 62 },
      { day: "Week 2", score: 70 },
      { day: "Week 3", score: 78 },
      { day: "Week 4", score: 86 },
    ],

    "3 Months": [
      { day: "June", score: 58 },
      { day: "July", score: 72 },
      { day: "August", score: 86 },
    ],
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">

        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Performance Analytics
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Track your learning performance
          </p>
        </div>

        <div className="flex bg-gray-100 rounded-lg p-1">

          {["7 Days", "30 Days", "3 Months"].map((item) => (
            <button
              key={item}
              onClick={() => setPeriod(item)}
              className={`px-3 py-2 text-sm rounded-md transition ${
                period === item
                  ? "bg-white text-blue-600 shadow-sm font-medium"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {item}
            </button>
          ))}

        </div>

      </div>

      <div className="w-full h-72">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart data={chartData[period]}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="day" />

            <YAxis domain={[0, 100]} />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="score"
              stroke="#2563eb"
              strokeWidth={3}
              dot={{ r: 4 }}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  )
}

export default PerformanceChart