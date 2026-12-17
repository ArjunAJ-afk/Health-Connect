import { useEffect, useState } from "react"
import Navbar from "../components/Navbar"
import { motion } from "framer-motion"

export default function AdminDashboard() {

  const [facility, setFacility] = useState(null)
  const [doctors, setDoctors] = useState([])
  const [appointments, setAppointments] = useState([]) // ✅ NEW
  const [activeTab, setActiveTab] = useState("facility")

  const [editingDoctorId, setEditingDoctorId] = useState(null)

  const [newDoctor, setNewDoctor] = useState({
    name: "",
    photo: "",
    specialization: "",
    department: "",
    experience: "",
    languages: "",
    education: "",
    registration_number: "",
    treatments: "",
    research_papers: "",
    availability_time: ""
  })

  // Load facility
  useEffect(() => {

    fetch("http://localhost:5000/api/admin/facility", {
      credentials: "include"
    })
      .then(res => res.json())
      .then(data => setFacility(data))

    fetchDoctors()
    fetchAppointments() // ✅ NEW

  }, [])

  const fetchDoctors = () => {
    fetch("http://localhost:5000/api/admin/doctors", {
      credentials: "include"
    })
      .then(res => res.json())
      .then(data => setDoctors(data))
  }

  // ✅ NEW
  const fetchAppointments = () => {
    fetch("http://localhost:5000/api/admin/appointments", {
      credentials: "include"
    })
      .then(res => res.json())
      .then(data => setAppointments(data))
  }

  const updateFacility = async () => {

    await fetch("http://localhost:5000/api/admin/facility/update", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(facility)
    })

    alert("Facility updated successfully")

  }

  const saveDoctor = async () => {

    if (editingDoctorId) {

      await fetch(`http://localhost:5000/api/admin/doctors/update/${editingDoctorId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(newDoctor)
      })

      alert("Doctor updated successfully")

    } else {

      await fetch("http://localhost:5000/api/admin/doctors/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(newDoctor)
      })

      alert("Doctor added successfully")

    }

    setEditingDoctorId(null)

    setNewDoctor({
      name: "",
      photo: "",
      specialization: "",
      department: "",
      experience: "",
      languages: "",
      education: "",
      registration_number: "",
      treatments: "",
      research_papers: "",
      availability_time: ""
    })

    fetchDoctors()

  }

  const deleteDoctor = async (id) => {

    await fetch(`http://localhost:5000/api/admin/doctors/delete/${id}`, {
      method: "DELETE",
      credentials: "include"
    })

    fetchDoctors()

  }

  const cancelEdit = () => {

    setEditingDoctorId(null)

    setNewDoctor({
      name: "",
      photo: "",
      specialization: "",
      department: "",
      experience: "",
      languages: "",
      education: "",
      registration_number: "",
      treatments: "",
      research_papers: "",
      availability_time: ""
    })

  }

  // ✅ NEW
  const updateStatus = async (id, status) => {

    await fetch(`http://localhost:5000/api/admin/appointments/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ status })
    })

    fetchAppointments()
  }

  if (!facility) {
    return (
      <>
        <Navbar />
        <div className="p-20 text-center">
          <h2 className="text-2xl font-bold dark:text-white">Loading...</h2>
        </div>
      </>
    )
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100 dark:from-slate-950 dark:to-slate-900 py-24">

        <div className="max-w-4xl mx-auto bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl p-10 rounded-3xl shadow-2xl">

          <h1 className="text-3xl font-bold text-center dark:text-white mb-10">
            🏥 Facility Admin Panel
          </h1>

          {/* Tabs */}
          <div className="flex justify-center gap-6 mb-10">

            <button
              onClick={()=>setActiveTab("facility")}
              className={`px-6 py-2 rounded-lg ${
                activeTab==="facility"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-slate-700"
              }`}
            >
              Facility Info
            </button>

            <button
              onClick={()=>setActiveTab("doctors")}
              className={`px-6 py-2 rounded-lg ${
                activeTab==="doctors"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-slate-700"
              }`}
            >
              Doctors
            </button>

            {/* ✅ NEW TAB */}
            <button
              onClick={()=>setActiveTab("appointments")}
              className={`px-6 py-2 rounded-lg ${
                activeTab==="appointments"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-slate-700"
              }`}
            >
              Appointments
            </button>

          </div>

          {/* FACILITY TAB (UNCHANGED) */}
          {activeTab === "facility" && (
            <div className="space-y-6">
              {/* SAME AS YOUR CODE */}
            </div>
          )}

          {/* DOCTORS TAB (UNCHANGED) */}
          {activeTab === "doctors" && (
            <div className="space-y-8">
              {/* SAME AS YOUR CODE */}
            </div>
          )}

          {/* ✅ NEW APPOINTMENTS TAB */}
          {activeTab === "appointments" && (

  <div className="space-y-6">

    {appointments.length === 0 && (
      <p className="text-center text-gray-500">
        No appointments yet
      </p>
    )}

    {appointments.map(a => (

      <motion.div
        key={a.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow-lg flex justify-between items-center"
      >

        <div className="space-y-1">

          <div className="font-semibold text-lg dark:text-white">
            {a.patient_name}
          </div>

          <div className="text-sm text-gray-500">
            Doctor: {a.doctor_name}
          </div>

          <div className="text-sm text-gray-500">
            {a.date} • {a.time}
          </div>

          {/* STATUS BADGE */}
          <span className={`inline-block mt-2 px-3 py-1 text-xs rounded-full font-semibold
            ${a.status === "approved" && "bg-green-100 text-green-600"}
            ${a.status === "rejected" && "bg-red-100 text-red-600"}
            ${a.status === "pending" && "bg-yellow-100 text-yellow-600"}
          `}>
            {a.status}
          </span>

        </div>

        <div className="flex gap-3">

          <button
            onClick={() => updateStatus(a.id, "approved")}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            Approve
          </button>

          <button
            onClick={() => updateStatus(a.id, "rejected")}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Reject
          </button>

        </div>

      </motion.div>

    ))}

  </div>

)}

        </div>
      </div>

    </>
  )
}