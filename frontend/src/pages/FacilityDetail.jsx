import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

export default function FacilityDetail() {

  const { id } = useParams()
  const navigate = useNavigate()

  const [user, setUser] = useState(null)
  const [facility, setFacility] = useState(null)
  const [selectedDoctor, setSelectedDoctor] = useState(null)
  const [loading, setLoading] = useState(false)
  const [notification, setNotification] = useState(null)
  const [isAdminOwner, setIsAdminOwner] = useState(false)

  // 🔐 CHECK LOGIN
  useEffect(() => {
    fetch("http://localhost:5000/api/auth/me", {
      credentials: "include"
    })
      .then(res => res.json())
      .then(data => {
        if (data.user_id) {
          setUser(data)
          
          if (data.role == "admin" && data.institution_id == id) {
            setIsAdminOwner(true)
          }
        } else {
          setUser(null)
        }  
      })
  }, [id])

  // 📦 Fetch Facility
  useEffect(() => {
    fetch(`http://localhost:5000/api/facilities/${id}`)
      .then(res => res.json())
      .then(data => setFacility(data))
      .catch(err => console.error("Facility fetch error:", err))
  }, [id])

  if (!facility) return <div className="p-20">Loading...</div>

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100 dark:from-slate-950 dark:to-slate-900 py-24">

        <div className="container mx-auto px-6 max-w-6xl">

          {/* Hospital Info */}

          <div className="mb-16">

            <h1 className="text-4xl font-bold dark:text-white mb-4">
              {facility.name}
            </h1>

            <p className="text-gray-600 dark:text-gray-300 mb-6">
              📍 {facility.city}
            </p>
          
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl">

              <p className="dark:text-gray-300 mb-6">
                {facility.description}
              </p>

              <div className="grid md:grid-cols-3 gap-6 text-sm text-gray-600 dark:text-gray-400">

                <div>
                  📞 Contact <br />
                  {facility.contact_number}
                </div>

                <div>
                  ⏰ Working Hours <br />
                  {facility.working_hours}
                </div>

                <div>
                  🎫 OP Ticket Price <br />
                  {facility.op_ticket_price}
                </div>

              </div>

            </div>

          </div>

          {/* Doctor Cards */}

          <section className="space-y-8 mb-20">

            <h2 className="text-2xl font-semibold dark:text-white">
              Available Doctors
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

              {facility.doctors.map(doc => (

<motion.div
key={doc.id}
whileHover={{ scale: 1.05 }}
onClick={() => setSelectedDoctor(doc)}
className="p-6 rounded-2xl cursor-pointer transition-all duration-300 bg-white dark:bg-slate-800 dark:text-white shadow-lg hover:shadow-2xl border border-gray-100 dark:border-slate-700"
>

<div className="flex items-center gap-4">

<img
src={doc.photo || "https://via.placeholder.com/80"}
className="w-16 h-16 rounded-full object-cover"
/>

<div>

<h3 className="font-semibold text-lg">
{doc.name}
</h3>

<p className="text-sm text-gray-500 dark:text-gray-400">
{doc.specialization}
</p>

</div>

</div>

<div className="mt-4 flex flex-wrap gap-2 text-xs">

<span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">
🏥 {doc.department || "General"}
</span>

<span className="bg-green-100 text-green-700 px-2 py-1 rounded">
⭐ {doc.experience}
</span>

<span className="bg-purple-100 text-purple-700 px-2 py-1 rounded">
🕒 {doc.availability_time}
</span>

</div>

</motion.div>

))}

            </div>

          </section>

        </div>
      </div>


      {/* Doctor Profile Popup */}

<AnimatePresence>

{selectedDoctor && (

<motion.div
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}
className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
>

<motion.div
initial={{ scale: 0.85 }}
animate={{ scale: 1 }}
exit={{ scale: 0.85 }}
className="bg-white dark:bg-slate-900 p-10 rounded-2xl max-w-3xl w-full shadow-2xl overflow-y-auto max-h-[90vh]"
>

{/* HEADER */}

<div className="flex gap-6 items-center mb-8">

<img
src={selectedDoctor.photo || "https://via.placeholder.com/120"}
className="w-28 h-28 rounded-full object-cover"
/>

<div>

<h2 className="text-2xl font-bold dark:text-white">
{selectedDoctor.name}
</h2>

<p className="text-gray-600 dark:text-gray-300">
{selectedDoctor.specialization}
</p>

<p className="text-sm text-gray-500">
{selectedDoctor.experience} Experience
</p>

<div className="flex gap-2 mt-2">

<span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">
🏥 {selectedDoctor.department || "General"}
</span>

<span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">
🕒 {selectedDoctor.availability_time}
</span>

</div>

</div>

</div>


{/* PROFESSIONAL DETAILS */}

<h3 className="text-lg font-semibold mb-4 dark:text-white">
💼 Professional Details
</h3>


<div className="space-y-4">


{/* Languages */}

<div className="bg-gray-100 dark:bg-slate-800 p-5 rounded-xl border-l-4 border-blue-500">

<h4 className="font-semibold dark:text-white mb-2">
🗣 Languages Spoken
</h4>

<p className="text-sm text-gray-600 dark:text-gray-300">
{selectedDoctor.languages || "Not Available"}
</p>

</div>


{/* Education */}

<div className="bg-gray-100 dark:bg-slate-800 p-5 rounded-xl border-l-4 border-blue-500">

<h4 className="font-semibold dark:text-white mb-2">
🎓 Education
</h4>

<p className="text-sm text-gray-600 dark:text-gray-300">
{selectedDoctor.education || "Not Available"}
</p>

</div>


{/* Registration */}

<div className="bg-gray-100 dark:bg-slate-800 p-5 rounded-xl border-l-4 border-blue-500">

<h4 className="font-semibold dark:text-white mb-2">
🪪 Medical Registration
</h4>

<p className="text-sm text-gray-600 dark:text-gray-300">
{selectedDoctor.registration_number || "Not Available"}
</p>

</div>


{/* Treatments */}

<div className="bg-gray-100 dark:bg-slate-800 p-5 rounded-xl border-l-4 border-blue-500">

<h4 className="font-semibold dark:text-white mb-2">
💊 Treatments
</h4>

<p className="text-sm text-gray-600 dark:text-gray-300">
{selectedDoctor.treatments || "Not Available"}
</p>

</div>


{/* Research */}

<div className="bg-gray-100 dark:bg-slate-800 p-5 rounded-xl border-l-4 border-blue-500">

<h4 className="font-semibold dark:text-white mb-2">
📚 Research & Publications
</h4>

<p className="text-sm text-gray-600 dark:text-gray-300">
{selectedDoctor.research_papers || "Not Available"}
</p>

</div>


</div>


{/* ACTION BUTTONS */}

<div className="flex gap-4 mt-8">

<button
onClick={() =>
navigate(`/hospital-booking/${facility.id}/${selectedDoctor.id}`)
}
className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:scale-105 transition"
>
Book Appointment
</button>

<button
onClick={() => setSelectedDoctor(null)}
className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
>
Close
</button>

</div>

</motion.div>
</motion.div>
)}

</AnimatePresence>

      {/* Notification System (unchanged) */}

      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className={`fixed bottom-6 right-6 px-6 py-4 rounded-xl shadow-xl text-white z-50
              ${notification.type === "success"
                ? "bg-green-500"
                : "bg-red-500"}
            `}
          >
            {notification.message}
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />

    </>
  )
}