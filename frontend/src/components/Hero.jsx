import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import { Search, X, Loader2 } from "lucide-react"
import { Link } from "react-router-dom"
import heroImage from "../assets/Hero.jpg"

export default function Hero({ facilities = [], setSearchTerm }) {

  const [input, setInput] = useState("")
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [placeholderIndex, setPlaceholderIndex] = useState(0)

  const placeholders = [
    "Search hospitals...",
    "Search by city...",
    "Find cardiologists...",
    "Find diagnostic labs..."
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    setLoading(true)

    const timeout = setTimeout(() => {
      setSearchTerm(input)

      if (input.trim() === "") {
        setResults([])
      } else {
        const filtered = facilities.filter(f =>
          f.name.toLowerCase().includes(input.toLowerCase()) ||
          f.city.toLowerCase().includes(input.toLowerCase())
        )
        setResults(filtered.slice(0, 5))
      }

      setLoading(false)
    }, 500)

    return () => clearTimeout(timeout)
  }, [input, facilities, setSearchTerm])

  return (
    <section className="relative h-[100vh] flex items-center justify-center text-white overflow-hidden">

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${heroImage})` }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-blue-950/80 to-indigo-950/80" />

      {/* Glow Blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-indigo-500/30 rounded-full blur-3xl animate-pulse" />

      <div className="relative z-10 text-center max-w-5xl px-6">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-7xl font-extrabold mb-6 leading-tight"
        >
          Your Health. <br />
          <span className="bg-gradient-to-r from-blue-300 to-indigo-300 bg-clip-text text-transparent">
            Simplified.
          </span>
        </motion.h1>

        <p className="text-xl md:text-2xl opacity-90 mb-12 max-w-2xl mx-auto">
          Discover top hospitals, trusted doctors, and book appointments instantly.
        </p>

        {/* Search Box */}
        <div className="relative max-w-3xl mx-auto mb-12">

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl flex items-center px-6 py-4 focus-within:ring-2 focus-within:ring-blue-400 transition">

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={placeholders[placeholderIndex]}
              className="flex-1 bg-transparent text-white placeholder-white/70 outline-none text-lg"
            />

            {input && !loading && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="mr-3 cursor-pointer text-white/70 hover:text-white"
                onClick={() => {
                  setInput("")
                  setResults([])
                  setSearchTerm("")
                }}
              >
                <X size={20} />
              </motion.div>
            )}

            {loading ? (
              <Loader2 size={24} className="animate-spin text-white/80" />
            ) : (
              <motion.div
                whileHover={{ scale: 1.2, rotate: 8 }}
                className="text-white/80 hover:text-white cursor-pointer hover:drop-shadow-lg"
              >
                <Search size={24} />
              </motion.div>
            )}
          </div>

        </div>

        {/* CTA Buttons */}
        <div className="flex justify-center gap-6 flex-wrap">

          <motion.div whileHover={{ scale: 1.05 }}>
            <Link
              to="/facilities"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-xl hover:shadow-2xl transition"
            >
              Explore Facilities
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }}>
            <Link
              to="/login"
              className="px-8 py-4 rounded-full border border-white/40 text-white font-semibold backdrop-blur-lg hover:bg-white/20 transition"
            >
              Get Started
            </Link>
          </motion.div>

        </div>

      </div>
    </section>
  )
}