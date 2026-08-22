import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

function ActivityChart() {
  const data = [
    { subject: "Python", assignments: 85, labs: 75 },
    { subject: "SQL", assignments: 72, labs: 80 },
    { subject: "ML", assignments: 90, labs: 65 },
    { subject: "Statistics", assignments: 68, labs: 70 },
    { subject: "Pandas", assignments: 88, labs: 92 },
  ]

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">

      <div className="mb-5">
        <h2 className="text-lg font-semibold text-gray-900">
          Assignment & Lab Performance
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Performance across your subjects
        </p>
      </div>

      <div className="w-full h-72">

        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="subject" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Bar
              dataKey="assignments"
              name="Assignments"
              fill="#2563eb"
              radius={[4, 4, 0, 0]}
            />

            <Bar
              dataKey="labs"
              name="Labs"
              fill="#16a34a"
              radius={[4, 4, 0, 0]}
            />

          </BarChart>
        </ResponsiveContainer>

      </div>

    </div>
  )
}

export default ActivityChart