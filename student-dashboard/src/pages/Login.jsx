import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleLogin = (event) => {
    event.preventDefault()

    if (!email || !password) {
      setError("Please enter your email and password.")
      return
    }

    // Temporary frontend authentication
    localStorage.setItem("isLoggedIn", "true")
    localStorage.setItem("userEmail", email)

    navigate("/dashboard")
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 sm:p-8">

        {/* Logo */}

        <div className="text-center mb-8">

          <div className="mx-auto w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-2xl">
            🎓
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mt-4">
            Student Dashboard
          </h1>

          <p className="text-gray-500 mt-1">
            Sign in to continue learning
          </p>

        </div>

        {/* Login Form */}

        <form onSubmit={handleLogin} className="space-y-5">

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg p-3">
              {error}
            </div>
          )}

          {/* Email */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Remember */}

          <div className="flex items-center justify-between text-sm">

            <label className="flex items-center gap-2 text-gray-600">
              <input
                type="checkbox"
                className="rounded"
              />
              Remember me
            </label>

            <button
              type="button"
              className="text-blue-600 hover:text-blue-700"
            >
              Forgot password?
            </button>

          </div>

          {/* Login */}

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Sign In
          </button>

        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Student Learning Platform
        </p>

      </div>

    </div>
  )
}

export default Login