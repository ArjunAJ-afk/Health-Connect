import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

export default function HospitalBooking() {

  const { facilityId, doctorId } = useParams()
  const navigate = useNavigate()

  const [doctor, setDoctor] = useState(null)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  const [success, setSuccess] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")

  const today = new Date().toISOString().split("T")[0]

  const [formData, setFormData] = useState({
    full_name: "",
    dob: "",
    gender: "",
    phone: "",
    email: "",
    address: "",
    symptoms: "",
    allergies: "",
    chronic_conditions: "",
    emergency_contact: "",
    emergency_phone: "",
    date: "",
    time: ""
  })

  useEffect(() => {
    fetch("http://localhost:5000/api/auth/me", {
      credentials: "include"
    })
      .then(res => res.json())
      .then(data => {
        if (data.user_id) setUser(data)
        else setUser(null)
      })
  }, [])

  useEffect(() => {
    fetch(`http://localhost:5000/api/facilities/${facilityId}`)
      .then(res => res.json())
      .then(data => {
        const selectedDoctor = data.doctors.find(
          d => d.id === parseInt(doctorId)
        )
        setDoctor(selectedDoctor)
      })
  }, [facilityId, doctorId])

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!user) {
      setErrorMsg("Please login first")
      return
    }

    try {
      setLoading(true)

      const response = await fetch(
        "http://localhost:5000/api/appointments/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            ...formData,
            doctor_id: doctorId,
            institution_id: facilityId
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        setErrorMsg(data.error || "Booking failed")
        return
      }

      setSuccess(true)

      setTimeout(() => {
        navigate("/dashboard")
      }, 2000)

    } catch (error) {
      setErrorMsg("Server error")
    } finally {
      setLoading(false)
    }
  }

  if (!doctor) return <div className="p-20">Loading...</div>

  return (
    <>
      <Navbar />

      {/* SUCCESS POPUP */}
      <AnimatePresence>
        {success && (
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
              className="bg-white dark:bg-slate-800 p-10 rounded-2xl text-center shadow-xl"
            >
              <div className="text-green-500 text-5xl mb-4">✔</div>
              <h2 className="text-xl font-bold dark:text-white">
                Appointment Booked!
              </h2>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ERROR POPUP */}
      <AnimatePresence>
        {errorMsg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ y: 50 }}
              animate={{ y: 0 }}
              exit={{ y: 50 }}
              className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-xl text-center"
            >
              <p className="text-red-500 mb-4">{errorMsg}</p>

              <button
                onClick={() => setErrorMsg("")}
                className="bg-red-500 text-white px-5 py-2 rounded"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen py-24 bg-gradient-to-br from-slate-50 to-blue-100 dark:from-slate-950 dark:to-slate-900">

        <div className="max-w-3xl mx-auto px-6">

          <h1 className="text-3xl font-bold mb-6 dark:text-white">
            Book Appointment
          </h1>

          {/* Doctor Card */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl p-6 rounded-2xl shadow-xl mb-10">
            <h2 className="text-xl font-semibold dark:text-white">
              {doctor.name}
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              {doctor.specialization}
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Experience: {doctor.experience}
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-4">

            <input className="input-field" placeholder="Full Name"
              value={formData.full_name}
              onChange={e => setFormData({...formData, full_name:e.target.value})}
            />

            <input className="input-field" type="date"
              value={formData.dob}
              onChange={e => setFormData({...formData, dob:e.target.value})}
            />

            <select className="input-field"
              value={formData.gender}
              onChange={e => setFormData({...formData, gender:e.target.value})}
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
            </select>

            <input className="input-field" placeholder="Phone"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone:e.target.value})}
            />

            <input className="input-field" placeholder="Email"
              value={formData.email}
              onChange={e => setFormData({...formData, email:e.target.value})}
            />

            <input className="input-field" placeholder="Address"
              value={formData.address}
              onChange={e => setFormData({...formData, address:e.target.value})}
            />

            <textarea className="input-field" placeholder="Symptoms"
              value={formData.symptoms}
              onChange={e => setFormData({...formData, symptoms:e.target.value})}
            />

            <input className="input-field" type="date" min={today}
              value={formData.date}
              onChange={e => setFormData({...formData, date:e.target.value})}
            />

            <input className="input-field" type="time"
              value={formData.time}
              onChange={e => setFormData({...formData, time:e.target.value})}
            />

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 rounded-xl flex justify-center items-center"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                "Confirm Appointment"
              )}
            </button>

          </form>

        </div>
      </div>

      <Footer />
    </>
  )
}