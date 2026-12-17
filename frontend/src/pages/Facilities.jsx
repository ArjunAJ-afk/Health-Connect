import { useEffect, useState } from "react"
import Navbar from "../components/Navbar"
import FacilityCard from "../components/FacilityCard"
import Footer from "../components/Footer"

export default function Facilities() {

  const [facilities, setFacilities] = useState([])

  useEffect(() => {
    fetch("http://localhost:5000/api/facilities/")
      .then(res => res.json())
      .then(data => setFacilities(data))
  }, [])

  return (
    <>
      <Navbar />

      <div className="bg-gradient-to-b from-blue-100 to-indigo-100 dark:from-slate-900 dark:to-black py-32 min-h-screen">
        <div className="container mx-auto px-6">

          <h1 className="text-5xl font-bold text-center mb-20 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            All Healthcare Facilities
          </h1>

          <div className="grid md:grid-cols-3 gap-10">
            {facilities.map(facility => (
              <FacilityCard key={facility.id} facility={facility} />
            ))}
          </div>

        </div>
      </div>

      <Footer />
    </>
  )
}