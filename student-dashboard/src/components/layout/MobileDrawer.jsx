function MobileDrawer({ open, onClose }) {

  if (!open) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 md:hidden">

      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      <aside className="relative w-72 h-full bg-white p-6">

        <h1 className="text-2xl font-bold text-blue-600 mb-8">
          LearnAI
        </h1>

        <nav className="space-y-2">

          <button className="w-full text-left px-4 py-3 rounded-lg bg-blue-50 text-blue-600">
            Overview
          </button>

          <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100">
            AI Learning Path
          </button>

          <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100">
            Assignments
          </button>

          <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100">
            Labs
          </button>

          <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100">
            Analytics
          </button>

        </nav>

      </aside>

    </div>
  )
}

export default MobileDrawer