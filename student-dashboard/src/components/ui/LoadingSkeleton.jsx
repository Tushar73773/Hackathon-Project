function LoadingSkeleton() {
  return (
    <div className="animate-pulse space-y-6">

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="h-28 bg-gray-200 rounded-xl" />
        <div className="h-28 bg-gray-200 rounded-xl" />
        <div className="h-28 bg-gray-200 rounded-xl" />
        <div className="h-28 bg-gray-200 rounded-xl" />
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <div className="h-80 bg-gray-200 rounded-xl" />

        <div className="h-80 bg-gray-200 rounded-xl" />

      </div>

      {/* Lower section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div className="h-64 bg-gray-200 rounded-xl" />

        <div className="h-64 bg-gray-200 rounded-xl" />

      </div>

    </div>
  )
}

export default LoadingSkeleton