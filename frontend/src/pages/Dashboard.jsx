import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

export default function Dashboard() {

  const [appointments, setAppointments] = useState([])
  const [confirmCancelId, setConfirmCancelId] = useState(null)
  const [successMessage, setSuccessMessage] = useState("")

  const fetchAppointments = () => {
    fetch("http://localhost:5000/api/appointments/", {
      credentials: "include"
    })
      .then(res => res.json())
      .then(data => {
        // ✅ Hide cancelled automatically
        const filtered = data.filter(a => a.status !== "Cancelled")
        setAppointments(filtered)
      })
  }

  useEffect(() => {
    fetchAppointments()
  }, [])

  // ✅ FIXED CANCEL FUNCTION
  const cancelAppointment = async (id) => {

    try {
      const res = await fetch(
        `http://localhost:5000/api/appointments/${id}/cancel`,
        {
          method: "PUT",
          credentials: "include"
        }
      )

      const data = await res.json()

      if (!res.ok) {
        alert(data.error || "Cancel failed")
        return
      }

      // 🎉 success message
      setSuccessMessage("Appointment cancelled successfully")

      // 🧹 remove card instantly
      setAppointments(prev => prev.filter(a => a.id !== id))

      setConfirmCancelId(null)

      setTimeout(() => {
        setSuccessMessage("")
      }, 2500)

    } catch (err) {
      console.error(err)
      alert("Error cancelling appointment")
    }
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-24">
        <div className="container mx-auto px-6">

          {/* ✅ SUCCESS POPUP */}
          <AnimatePresence>
            {successMessage && (
              <motion.div
                initial={{ opacity: 0, y: -40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                className="fixed top-24 left-1/2 -translate-x-1/2 bg-green-600 text-white px-6 py-3 rounded-xl shadow-xl z-50"
              >
                ✅ {successMessage}
              </motion.div>
            )}
          </AnimatePresence>

          <h1 className="text-3xl font-bold mb-10 dark:text-white">
            My Appointments
          </h1>

          {appointments.length === 0 && (
            <div className="text-gray-500 dark:text-gray-400">
              No active appointments.
            </div>
          )}

          {/* ✅ ANIMATED LIST */}
          <AnimatePresence>
            <div className="grid gap-6">

              {appointments.map(a => (

                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }} // 🔥 smooth remove
                  className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700"
                >

                  {/* Header */}
                  <div className="flex justify-between items-center mb-4">

                    <div>
                      <h3 className="text-lg font-bold dark:text-white">
                        {a.full_name || a.patient_name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        👨‍⚕️ {a.doctor_name || "Doctor"}
                      </p>

                      <p className="text-xs text-gray-400">
                        🏥 {a.institution_name || "Facility"}
                      </p>
                    </div>

                    {/* Status */}
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold text-white
                      ${a.status === "Pending" && "bg-yellow-500"}
                      ${a.status === "Approved" && "bg-green-600"}
                      ${a.status === "Cancelled" && "bg-red-500"}
                    `}>
                      {a.status}
                    </span>

                  </div>

                  {/* Date & Time */}
                  <div className="flex gap-6 text-sm text-gray-600 dark:text-gray-300 mb-4">
                    <div>📅 {a.date}</div>
                    <div>⏰ {a.time}</div>
                  </div>

                  {/* Symptoms */}
                  {a.symptoms && (
                    <div className="text-sm text-gray-500 mb-4">
                      <strong>Symptoms:</strong> {a.symptoms}
                    </div>
                  )}

                  {/* Cancel Button */}
                  {(a.status === "Pending" || a.status === "Approved") && (
                    <button
                      onClick={() => setConfirmCancelId(a.id)}
                      className="mt-2 bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition"
                    >
                      Cancel Appointment
                    </button>
                  )}

                  {/* CONFIRM MODAL */}
                  <AnimatePresence>
                    {confirmCancelId === a.id && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
                      >
                        <motion.div
                          initial={{ scale: 0.8 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0.8 }}
                          className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl"
                        >
                          <h2 className="text-xl font-semibold mb-4 dark:text-white">
                            Cancel Appointment?
                          </h2>

                          <div className="flex justify-end gap-4">
                            <button
                              onClick={() => setConfirmCancelId(null)}
                              className="px-4 py-2 bg-gray-300 rounded"
                            >
                              No
                            </button>

                            <button
                              onClick={() => cancelAppointment(a.id)}
                              className="px-4 py-2 bg-red-500 text-white rounded"
                            >
                              Yes
                            </button>
                          </div>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </motion.div>

              ))}

            </div>
          </AnimatePresence>

        </div>
      </div>

      <Footer />
    </>
  )
}