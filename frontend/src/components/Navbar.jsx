import { motion, AnimatePresence } from "framer-motion"
import { Link, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { Sun, Moon } from "lucide-react"

export default function Navbar() {

  const [user, setUser] = useState(null)
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(false)

  const navigate = useNavigate()

  // Load theme
  useEffect(() => {
    const theme = localStorage.getItem("theme")
    if (theme === "dark") {
      document.documentElement.classList.add("dark")
      setDark(true)
    }
  }, [])

  const toggleTheme = () => {
    if (dark) {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    } else {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    }
    setDark(!dark)
  }

  // Check login
  const checkUser = async () => {
    const res = await fetch("http://localhost:5000/api/auth/me", {
      credentials: "include"
    })

    const data = await res.json()

    if (data.user_id) {
      setUser(data)
    } else {
      setUser(null)
    }
  }

  useEffect(() => {
    checkUser()
  }, [])

  const handleLogout = async () => {
    await fetch("http://localhost:5000/api/auth/logout", {
      method: "POST",
      credentials: "include"
    })

    window.location.href = "/"
  }

  const goToDashboard = () => {
    if (user?.role === "admin" || user?.role === "hospital_admin") {
      navigate("/admin/dashboard")
    } else {
      navigate("/dashboard")
    }
  }

  return (
    <div className="fixed top-0 left-0 w-full backdrop-blur-lg bg-white/80 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">

        <Link
          to="/"
          className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
        >
          HealthConnect
        </Link>

        <div className="flex items-center gap-8">

          <Link to="/" className="hover:text-blue-600 transition">
            Home
          </Link>

          <Link to="/facilities" className="hover:text-blue-600 transition">
            Facilities
          </Link>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-slate-200 dark:bg-slate-800 transition"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {!user ? (
            <Link
              to="/login"
              className="btn-primary px-5 py-2 rounded-lg"
            >
              Login
            </Link>
          ) : (
            <div className="relative">

              <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white font-semibold">
                  {user.name.charAt(0).toUpperCase()}
                </div>

                <span className="font-semibold dark:text-white">
                  {user.name}
                </span>
              </button>

              <AnimatePresence>
                {open && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-4 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl p-4 space-y-3"
                  >

                    <button
                      onClick={goToDashboard}
                      className="block w-full text-left hover:text-blue-600"
                    >
                      My Dashboard
                    </button>

                    <button
                      onClick={handleLogout}
                      className="w-full text-left text-red-500 hover:text-red-600"
                    >
                      Logout
                    </button>

                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          )}

        </div>
      </div>
    </div>
  )
}