import { useEffect, useState } from "react"
import ErrorState from "../components/ui/ErrorState"
import EmptyState from "../components/ui/EmptyState"
import LoadingSkeleton from "../components/ui/LoadingSkeleton"
import StatCard from "../components/dashboard/StatCard"
import LearningPath from "../components/dashboard/LearningPath"
import WeakConcepts from "../components/dashboard/WeakConcepts"
import AssignmentCard from "../components/dashboard/AssignmentCard"
import LabsProgress from "../components/dashboard/LabsProgress"
import RecentActivity from "../components/dashboard/RecentActivity"
import PerformanceChart from "../components/dashboard/PerformanceChart"
import AnalyticsSummary from "../components/dashboard/AnalyticsSummary"
import ActivityChart from "../components/dashboard/ActivityChart"

function Dashboard() {
  const [loading, setLoading] = useState(true)
  const [selectedAssignment, setSelectedAssignment] = useState(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <main className="p-4 md:p-6 lg:p-8 fade-in max-w-[1600px] mx-auto w-full">

      {loading ? (
        <LoadingSkeleton />
      ) : (
        <>
          {/* Welcome Section */}
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Welcome back, Tushar 👋
            </h1>

            <p className="mt-1 text-gray-500">
              Continue your learning journey and reach your goals.
            </p>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">

            <StatCard
              title="Learning Progress"
              value="72%"
              subtitle="+8% this week"
              icon="📚"
            />

            <StatCard
              title="Assignments"
              value="8/12"
              subtitle="4 remaining"
              icon="📝"
            />

            <StatCard
              title="Labs Completed"
              value="14"
              subtitle="6 labs remaining"
              icon="🧪"
            />

            <StatCard
              title="Current Streak"
              value="7 days"
              subtitle="Keep it going!"
              icon="🔥"
            />

          </div>

          {/* AI Learning Path */}
          <div className="mt-6">
            <LearningPath />
          </div>

          {/* Weak Concepts */}
          <div className="mt-6">
            <WeakConcepts />
          </div>

          {/* Assignments */}
          <div className="mt-6">

            <div className="mb-5">
              <h2 className="text-xl font-bold text-gray-900">
                Assignments
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Keep track of your current assignments
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <AssignmentCard
                title="Sales Data Analysis"
                subject="Python"
                dueDate="Aug 22"
                progress={75}
                status="In Progress"
                onContinue={() =>
                  setSelectedAssignment("Sales Data Analysis")
                }
              />

              <AssignmentCard
                title="Database Design"
                subject="SQL"
                dueDate="Aug 24"
                progress={40}
                status="In Progress"
                onContinue={() =>
                  setSelectedAssignment("Database Design")
                }
              />

              <AssignmentCard
                title="ML Classification"
                subject="Machine Learning"
                dueDate="Aug 27"
                progress={20}
                status="Not Started"
                onContinue={() =>
                  setSelectedAssignment("ML Classification")
                }
              />

              <AssignmentCard
                title="Statistics Analysis"
                subject="Statistics"
                dueDate="Aug 29"
                progress={90}
                status="Almost Done"
                onContinue={() =>
                  setSelectedAssignment("Statistics Analysis")
                }
              />

            </div>

            {/* Selected Assignment */}
            {selectedAssignment && (
              <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-5">

                <div className="flex items-center justify-between">

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {selectedAssignment}
                    </h3>

                    <p className="text-sm text-gray-600 mt-1">
                      Assignment selected. You can continue working on it.
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedAssignment(null)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    ✕
                  </button>

                </div>

                <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Start Assignment
                </button>

              </div>
            )}

          </div>

          {/* Labs & Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">

            <LabsProgress />

            <RecentActivity />

          </div>

          {/* Performance Analytics */}
          <div className="mt-6">

            <AnalyticsSummary />

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

              <PerformanceChart />

              <ActivityChart />

            </div>

          </div>

        </>
      )}

    </main>
  )
}

export default Dashboard