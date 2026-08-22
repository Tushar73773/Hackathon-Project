import { useNavigate, useLocation } from "react-router-dom"

function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate()
  const location = useLocation()

  const menuItems = [
    { name: "Overview", icon: "🏠", path: "/dashboard" },
    { name: "Learning Path", icon: "📚", path: "/learning" },
    { name: "Assignments", icon: "📝", path: "/assignments" },
    { name: "Labs", icon: "🧪", path: "/labs" },
    { name: "Analytics", icon: "📊", path: "/analytics" },
  ]

  const handleNavigation = (path) => {
    navigate(path)

    if (onClose) {
      onClose()
    }
  }

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0
          h-screen w-64
          bg-white
          border-r border-gray-200
          z-50
          flex flex-col
          transition-transform duration-300
          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >

        {/* Logo */}

        <div className="h-16 px-5 border-b flex items-center gap-3">

          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white">
            🎓
          </div>

          <div>
            <h1 className="font-bold text-gray-900">
              Student
            </h1>

            <p className="text-xs text-gray-500">
              Dashboard
            </p>
          </div>

          {/* Mobile close */}

          <button
            onClick={onClose}
            className="ml-auto lg:hidden text-gray-500"
          >
            ✕
          </button>

        </div>

        {/* Navigation */}

        <nav className="flex-1 p-4">

          <p className="text-xs font-semibold text-gray-400 uppercase mb-3 px-3">
            Menu
          </p>

          <div className="space-y-1">

            {menuItems.map((item) => {

              const active = location.pathname === item.path

              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNavigation(item.path)}
                  className={`
                    w-full
                    flex
                    items-center
                    gap-3
                    px-3
                    py-3
                    rounded-lg
                    text-left
                    cursor-pointer
                    transition-colors
                    ${
                      active
                        ? "bg-blue-100 text-blue-600"
                        : "text-gray-600 hover:bg-gray-100"
                    }
                  `}
                >

                  <span className="text-xl">
                    {item.icon}
                  </span>

                  <span className="font-medium">
                    {item.name}
                  </span>

                </button>
              )
            })}

          </div>

        </nav>

        {/* Settings */}

        <div className="p-4 border-t">

          <button
            type="button"
            onClick={() => alert("Settings page coming soon")}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer"
          >
            <span className="text-xl">⚙️</span>

            <span className="font-medium">
              Settings
            </span>
          </button>

        </div>

      </aside>
    </>
  )
}

export default Sidebar