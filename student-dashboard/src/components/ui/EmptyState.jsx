function EmptyState({
  icon = "📭",
  title = "Nothing here yet",
  message = "There is no data to display right now.",
  actionText,
  onAction,
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-8 text-center">

      <div className="text-4xl mb-4">
        {icon}
      </div>

      <h3 className="text-lg font-semibold text-gray-900">
        {title}
      </h3>

      <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
        {message}
      </p>

      {actionText && (
        <button
          onClick={onAction}
          className="mt-5 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          {actionText}
        </button>
      )}

    </div>
  )
}

export default EmptyState