function ErrorState({
  title = "Something went wrong",
  message = "We couldn't load this data. Please try again.",
  onRetry,
}) {
  return (
    <div className="bg-white border border-red-200 rounded-xl p-8 text-center">

      <div className="text-4xl mb-4">
        ⚠️
      </div>

      <h3 className="text-lg font-semibold text-gray-900">
        {title}
      </h3>

      <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
        {message}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-5 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Try Again
        </button>
      )}

    </div>
  )
}

export default ErrorState