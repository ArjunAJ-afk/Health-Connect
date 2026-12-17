import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

export default function Register() {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: "",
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
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Registration failed")
      }

      // Auto-login after registration
      await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      })

      navigate("/dashboard")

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
        <div className="bg-white dark:bg-slate-800 shadow-2xl rounded-2xl p-10 w-full max-w-md">

          <h2 className="text-2xl font-bold mb-6 text-center dark:text-white">
            Create Account
          </h2>

          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">

            <input
              type="text"
              required
              placeholder="Full Name"
              className="input-field w-full"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />

            <input
              type="email"
              required
              placeholder="Email Address"
              className="input-field w-full"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />

            <input
              type="password"
              required
              placeholder="Create Password"
              className="input-field w-full"
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
            />

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3"
            >
              {loading ? "Creating Account..." : "Register"}
            </button>

          </form>

        </div>
      </div>

      <Footer />
    </>
  )
}