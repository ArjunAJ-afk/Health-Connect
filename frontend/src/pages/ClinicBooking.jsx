import { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

export default function ClinicBooking() {

  const { clinicId, doctorId } = useParams()
  const navigate = useNavigate()

  const today = new Date().toISOString().split("T")[0]

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false) // ✅ NEW

  const [formData, setFormData] = useState({
    patient_name: "",
    phone: "",
    date: "",
    time: ""
  })

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.patient_name.trim() || !formData.phone.trim()) {
      alert("Please fill all required fields")
      return
    }

    try {
      setLoading(true)

      const response = await fetch(
        "http://localhost:5000/api/clinic-appointments/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            ...formData,
            doctor_id: parseInt(doctorId),
            institution_id: parseInt(clinicId)
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        alert(data.error || "Booking failed")
        return
      }

      // 🎉 SUCCESS ANIMATION
      setSuccess(true)

      setTimeout(() => {
        navigate("/dashboard")
      }, 2000)

    } catch (error) {
      console.error("FULL ERROR:", error)
      alert(error.message || "Server error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />

      {/* ✅ SUCCESS POPUP */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.7 }}
              className="bg-white dark:bg-slate-800 p-10 rounded-2xl shadow-2xl text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
                className="text-green-500 text-5xl mb-4"
              >
                ✔
              </motion.div>

              <h2 className="text-xl font-bold dark:text-white">
                Appointment Booked!
              </h2>

              <p className="text-gray-500 mt-2">
                Redirecting to dashboard...
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">

        <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg w-full max-w-md">

          <h2 className="text-2xl font-bold mb-6 dark:text-white">
            Clinic Appointment
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* SAME FORM (UNCHANGED) */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg disabled:opacity-50"
            >
              {loading ? "Booking..." : "Book Appointment"}
            </button>

          </form>

        </div>

      </div>

      <Footer />
    </>
  )
}