import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

export default function Login() {

  const navigate = useNavigate()

  const [loginMode, setLoginMode] = useState("patient")

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {

      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          credentials: "include",
          body: JSON.stringify({
            ...formData,
            role: loginMode === "admin" ? "hospital_admin" : "patient"
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Login failed")
      }

      if (loginMode === "admin") {
        navigate("/admin/dashboard")
      } else {
        navigate("/dashboard")
      }

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-100 dark:from-slate-950 dark:to-slate-900 py-20">

        <div className="bg-white dark:bg-slate-800 p-10 rounded-2xl shadow-2xl w-full max-w-md">

          <h2 className="text-2xl font-bold mb-6 text-center dark:text-white">
            Welcome Back
          </h2>

          <div className="flex mb-6 bg-slate-100 dark:bg-slate-700 rounded-lg overflow-hidden">

            <button
              type="button"
              onClick={() => setLoginMode("patient")}
              className={`flex-1 py-2 text-sm font-semibold transition ${
                loginMode === "patient"
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 dark:text-gray-300"
              }`}
            >
              Patient Login
            </button>

            <button
              type="button"
              onClick={() => setLoginMode("admin")}
              className={`flex-1 py-2 text-sm font-semibold transition ${
                loginMode === "admin"
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 dark:text-gray-300"
              }`}
            >
              Admin Login
            </button>

          </div>

          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">

            <input
              type="email"
              placeholder="Email Address"
              required
              value={formData.email}
              onChange={e =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="input-field w-full"
            />

            <input
              type="password"
              placeholder="Password"
              required
              value={formData.password}
              onChange={e =>
                setFormData({ ...formData, password: e.target.value })
              }
              className="input-field w-full"
            />

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          <p className="text-sm text-center mt-6 dark:text-gray-300">

            {loginMode === "patient" ? (
              <>
                Don’t have an account?{" "}
                <span
                  onClick={() => navigate("/register")}
                  className="text-blue-600 cursor-pointer hover:underline"
                >
                  Register here
                </span>
              </>
            ) : (
              <>
                Admin accounts are provided by the system administrator.
              </>
            )}

          </p>

        </div>

      </div>

      <Footer />
    </>
  )
}