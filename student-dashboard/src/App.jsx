import { useState } from "react"
import Learning from "./pages/Learning"
import Assignments from "./pages/Assignments"
import Labs from "./pages/Labs"
import Analytics from "./pages/Analytics"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"

import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Profile from "./pages/Profile"

import Navbar from "./components/layout/Navbar"
import Sidebar from "./components/layout/Sidebar"
import AIAssistant from "./components/ai/AIAssistant"

function ProtectedLayout() {
  const isLoggedIn = localStorage.getItem("isLoggedIn")

  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Sidebar */}

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}

      <div className="lg:ml-64 min-h-screen">

        {/* Navbar */}

        <Navbar
          onMenuClick={() => setSidebarOpen(true)}
        />

        {/* Pages */}

        <Routes>

          {/* Dashboard */}

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          {/* Profile */}

          <Route
            path="/profile"
            element={<Profile />}
          />

          {/* Learning */}

          <Route
  path="/learning"
  element={<Learning />}
/>

          {/* Assignments */}

          <Route
  path="/assignments"
  element={<Assignments />}
/>

          {/* Labs */}

          <Route
  path="/labs"
  element={<Labs />}
/>

          {/* Analytics */}

          <Route
  path="/analytics"
  element={<Analytics />}
/>

          {/* Unknown route */}

          <Route
            path="*"
            element={
              <Navigate to="/dashboard" replace />
            }
          />

        </Routes>

      </div>

      {/* AI Assistant */}

      <AIAssistant />

    </div>
  )
}


function Placeholder({ title }) {

  return (
    <main className="p-4 md:p-6">

      <h1 className="text-2xl font-bold text-gray-900">
        {title}
      </h1>

      <p className="text-gray-500 mt-2">
        This page will be built next.
      </p>

    </main>
  )
}


function App() {

  return (
    <BrowserRouter>

      <Routes>

        {/* Login */}

        <Route
          path="/login"
          element={<Login />}
        />

        {/* Protected application */}

        <Route
          path="/*"
          element={<ProtectedLayout />}
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App