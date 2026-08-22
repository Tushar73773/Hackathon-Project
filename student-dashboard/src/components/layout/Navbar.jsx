import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Navbar({ onMenuClick }) {
  const navigate = useNavigate()

  const [notificationOpen, setNotificationOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn")
    localStorage.removeItem("userEmail")

    setProfileOpen(false)

    navigate("/login")
  }

  const handleProfile = () => {
    setProfileOpen(false)
    navigate("/profile")
  }

  const handleDashboard = () => {
    navigate("/dashboard")
  }

  return (
    <header className="h-16 bg-white border-b border-gray-200 sticky top-0 z-30">

      <div className="h-full px-4 md:px-6 flex items-center justify-between">

        {/* =========================
            LEFT SIDE
        ========================== */}

        <div className="flex items-center gap-3">

          {/* Mobile Menu Button */}

          <button
            onClick={onMenuClick}
            className="lg:hidden w-10 h-10 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-600 text-xl"
            aria-label="Open menu"
          >
            ☰
          </button>

          {/* Logo / Dashboard */}

          <button
            onClick={handleDashboard}
            className="flex items-center gap-3"
          >

            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              🎓
            </div>

            <div className="hidden sm:block text-left">

              <h1 className="font-bold text-gray-900 leading-tight">
                Student Dashboard
              </h1>

              <p className="text-xs text-gray-500">
                Learning Platform
              </p>

            </div>

          </button>

        </div>

        {/* =========================
            RIGHT SIDE
        ========================== */}

        <div className="flex items-center gap-2">

          {/* =========================
              NOTIFICATION
          ========================== */}

          <div className="relative">

            <button
              onClick={() => {
                setNotificationOpen(!notificationOpen)
                setProfileOpen(false)
              }}
              className="relative w-10 h-10 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-600 text-xl transition"
              aria-label="Notifications"
            >
              🔔

              {/* Notification Badge */}

              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />

            </button>

            {/* Notification Dropdown */}

            {notificationOpen && (
              <div className="absolute right-0 top-12 w-80 max-w-[calc(100vw-2rem)] bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden">

                <div className="p-4 border-b border-gray-200 flex items-center justify-between">

                  <h3 className="font-semibold text-gray-900">
                    Notifications
                  </h3>

                  <span className="text-xs text-blue-600">
                    3 new
                  </span>

                </div>

                <div className="max-h-80 overflow-y-auto">

                  {/* Notification 1 */}

                  <div className="p-4 hover:bg-gray-50 border-b border-gray-100 cursor-pointer">

                    <div className="flex gap-3">

                      <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center">
                        📚
                      </div>

                      <div>

                        <p className="text-sm font-medium text-gray-900">
                          New assignment available
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          Database Design assignment has been added.
                        </p>

                        <p className="text-[10px] text-gray-400 mt-2">
                          10 minutes ago
                        </p>

                      </div>

                    </div>

                  </div>

                  {/* Notification 2 */}

                  <div className="p-4 hover:bg-gray-50 border-b border-gray-100 cursor-pointer">

                    <div className="flex gap-3">

                      <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center">
                        🎉
                      </div>

                      <div>

                        <p className="text-sm font-medium text-gray-900">
                          Learning streak updated
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          You've reached a 7-day learning streak!
                        </p>

                        <p className="text-[10px] text-gray-400 mt-2">
                          1 hour ago
                        </p>

                      </div>

                    </div>

                  </div>

                  {/* Notification 3 */}

                  <div className="p-4 hover:bg-gray-50 cursor-pointer">

                    <div className="flex gap-3">

                      <div className="w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center">
                        🤖
                      </div>

                      <div>

                        <p className="text-sm font-medium text-gray-900">
                          AI learning recommendation
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          You should review your weak concepts.
                        </p>

                        <p className="text-[10px] text-gray-400 mt-2">
                          Yesterday
                        </p>

                      </div>

                    </div>

                  </div>

                </div>

                <div className="p-3 border-t border-gray-200 text-center">

                  <button
                    onClick={() => setNotificationOpen(false)}
                    className="text-sm text-blue-600 hover:text-blue-700"
                  >
                    Mark all as read
                  </button>

                </div>

              </div>
            )}

          </div>

          {/* =========================
              PROFILE
          ========================== */}

          <div className="relative">

            <button
              onClick={() => {
                setProfileOpen(!profileOpen)
                setNotificationOpen(false)
              }}
              className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-100 transition"
            >

              {/* Avatar */}

              <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-lg">
                👤
              </div>

              {/* User Name */}

              <div className="hidden md:block text-left">

                <p className="text-sm font-medium text-gray-900">
                  Tushar
                </p>

                <p className="text-xs text-gray-500">
                  BCA Student
                </p>

              </div>

              <span className="hidden md:block text-gray-400 text-sm">
                ▼
              </span>

            </button>

            {/* Profile Dropdown */}

            {profileOpen && (
              <div className="absolute right-0 top-12 w-64 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden">

                {/* Profile Header */}

                <div className="p-4 bg-gray-50 border-b border-gray-200">

                  <div className="flex items-center gap-3">

                    <div className="w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center text-xl">
                      👤
                    </div>

                    <div className="min-w-0">

                      <p className="font-semibold text-gray-900">
                        Tushar
                      </p>

                      <p className="text-xs text-gray-500 truncate">
                        {localStorage.getItem("userEmail") ||
                          "student@example.com"}
                      </p>

                    </div>

                  </div>

                </div>

                {/* Profile Options */}

                <div className="p-2">

                  {/* My Profile */}

                  <button
                    onClick={handleProfile}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-100 text-left transition"
                  >

                    <span className="text-lg">
                      👤
                    </span>

                    <span className="text-sm text-gray-700">
                      My Profile
                    </span>

                  </button>

                  {/* Settings */}

                  <button
                    onClick={() => {
                      setProfileOpen(false)
                      alert("Settings page coming soon.")
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-100 text-left transition"
                  >

                    <span className="text-lg">
                      ⚙️
                    </span>

                    <span className="text-sm text-gray-700">
                      Settings
                    </span>

                  </button>

                </div>

                {/* Logout */}

                <div className="border-t border-gray-200 p-2">

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-red-50 text-left transition"
                  >

                    <span className="text-lg">
                      🚪
                    </span>

                    <span className="text-sm text-red-600 font-medium">
                      Logout
                    </span>

                  </button>

                </div>

              </div>
            )}

          </div>

        </div>

      </div>

    </header>
  )
}

export default Navbar