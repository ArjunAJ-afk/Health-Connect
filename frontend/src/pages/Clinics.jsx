import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

export default function Clinics() {

  const [clinics, setClinics] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    fetch("http://localhost:5000/api/facilities?type=Clinic")
      .then(res => res.json())
      .then(data => {
        setClinics(data)
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [])

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100 dark:from-slate-950 dark:to-slate-900 py-20">
        <div className="container mx-auto px-6 max-w-6xl">

          <h1 className="text-3xl font-bold mb-12 dark:text-white text-center">
            Clinics & Health Centres
          </h1>

          {loading ? (
            <p className="text-center dark:text-white">Loading...</p>
          ) : (

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

              {clinics.map(clinic => (
                <motion.div
                  key={clinic.id}
                  whileHover={{ scale: 1.03 }}
                  onClick={() => navigate(`/clinic/${clinic.id}`)}
                  className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl cursor-pointer transition"
                >
                  <h2 className="text-xl font-semibold dark:text-white mb-2">
                    {clinic.name}
                  </h2>

                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    📍 {clinic.city}
                  </p>

                  <p className="text-sm mt-2 text-gray-600 dark:text-gray-300">
                    {clinic.description}
                  </p>

                  <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                    ⏰ {clinic.working_hours}
                  </div>

                </motion.div>
              ))}

            </div>

          )}

        </div>
      </div>

      <Footer />
    </>
  )
}