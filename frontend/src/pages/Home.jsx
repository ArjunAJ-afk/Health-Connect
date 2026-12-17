import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import StatsSection from "../components/StatsSection"
import FacilityCard from "../components/FacilityCard"
import Footer from "../components/Footer"

export default function Home() {

  const [facilities, setFacilities] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    fetch("http://localhost:5000/api/facilities/")
      .then(res => res.json())
      .then(data => setFacilities(data))
  }, [])

  const filtered = facilities.filter(f =>
    f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.city.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <>
      <Navbar />

      <Hero facilities={facilities} setSearchTerm={setSearchTerm} />

      <StatsSection />

      <div className="bg-slate-50 dark:bg-slate-900 py-28">
        <div className="container mx-auto px-6">

          <h2 className="text-5xl font-bold mb-20 text-center bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Popular Facilities
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            {filtered.map(facility => (
              <FacilityCard key={facility.id} facility={facility} />
            ))}
          </div>

        </div>
      </div>

      <Footer />
    </>
  )
}