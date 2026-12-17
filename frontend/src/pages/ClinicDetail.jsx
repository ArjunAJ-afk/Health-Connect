import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

export default function ClinicDetail() {

  const { id } = useParams()
  const navigate = useNavigate()

  const [clinic, setClinic] = useState(null)
  const [user, setUser] = useState(null)

  // 🔐 Check login
  useEffect(() => {
    fetch("http://localhost:5000/api/auth/me", {
      credentials: "include"
    })
      .then(res => res.json())
      .then(data => {
        if (data.user_id) {
          setUser(data)
        }
      })
  }, [])

  // Fetch clinic
  useEffect(() => {
    fetch(`http://localhost:5000/api/facilities/${id}`)
      .then(res => res.json())
      .then(data => setClinic(data))
      .catch(err => console.error(err))
  }, [id])

  if (!clinic) return <div className="p-20">Loading...</div>

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100 dark:from-slate-950 dark:to-slate-900 py-24">

        <div className="container mx-auto px-6 max-w-5xl">

          {/* Clinic Info */}

          <h1 className="text-4xl font-bold dark:text-white mb-4">
            {clinic.name}
          </h1>

          <p className="text-gray-600 dark:text-gray-300 mb-6">
            📍 {clinic.city}
          </p>

          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl mb-16">

            <p className="dark:text-gray-300 mb-4">
              {clinic.description}
            </p>

            <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              📞 Contact: {clinic.contact_number}
            </div>

            <div className="text-sm text-gray-600 dark:text-gray-400">
              ⏰ Working Hours: {clinic.working_hours}
            </div>

          </div>


          {/* Doctors Section */}

          {clinic.doctors && clinic.doctors.length > 0 && (

            <>
              <h2 className="text-2xl font-semibold dark:text-white mb-8">
                Available Doctors
              </h2>

              <div className="grid md:grid-cols-2 gap-8">

                {clinic.doctors.map(doc => (

                  <motion.div
                    key={doc.id}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl transition flex flex-col justify-between"
                  >

                    <div>

                      <h3 className="text-lg font-semibold dark:text-white">
                        {doc.name}
                      </h3>

                      <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                        {doc.specialization}
                      </p>

                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                        Experience: {doc.experience}
                      </p>

                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        Availability: {doc.availability_time}
                      </p>

                    </div>

                    {/* Booking Button */}

                    <button
                      onClick={() => {

                        if (!user) {
                          navigate("/login")
                          return
                        }

                        navigate(`/clinic-booking/${clinic.id}/${doc.id}`)

                      }}
                      className="mt-6 px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:scale-105 transition"
                    >
                      Book Clinic Appointment
                    </button>

                  </motion.div>

                ))}

              </div>
            </>

          )}

        </div>

      </div>

      <Footer />
    </>
  )
}