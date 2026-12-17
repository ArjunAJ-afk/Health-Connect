import { useEffect, useState } from "react"
import Navbar from "../components/Navbar"

export default function AdminDoctors() {

  const [doctors, setDoctors] = useState([])

  const [name, setName] = useState("")
  const [specialization, setSpecialization] = useState("")
  const [department, setDepartment] = useState("")
  const [experience, setExperience] = useState("")

  const [photo, setPhoto] = useState("")
  const [education, setEducation] = useState("")
  const [languages, setLanguages] = useState("")
  const [registrationNumber, setRegistrationNumber] = useState("")
  const [treatments, setTreatments] = useState("")
  const [researchPapers, setResearchPapers] = useState("")
  const [availabilityTime, setAvailabilityTime] = useState("")

  const fetchDoctors = () => {
    fetch("http://localhost:5000/api/admin/doctors", {
      credentials: "include"
    })
      .then(res => res.json())
      .then(data => setDoctors(data))
  }

  useEffect(() => {
    fetchDoctors()
  }, [])

  const addDoctor = async () => {

    await fetch("http://localhost:5000/api/admin/doctors/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: JSON.stringify({
        name,
        specialization,
        department,
        experience,
        photo,
        education,
        languages,
        registration_number: registrationNumber,
        treatments,
        research_papers: researchPapers,
        availability_time: availabilityTime
      })
    })

    fetchDoctors()

    // Reset form
    setName("")
    setSpecialization("")
    setDepartment("")
    setExperience("")
    setPhoto("")
    setEducation("")
    setLanguages("")
    setRegistrationNumber("")
    setTreatments("")
    setResearchPapers("")
    setAvailabilityTime("")
  }

  const deleteDoctor = async (id) => {

    await fetch(
      `http://localhost:5000/api/admin/doctors/delete/${id}`,
      {
        method: "DELETE",
        credentials: "include"
      }
    )

    fetchDoctors()

  }

  return (
    <>
      <Navbar />

      <div className="p-20 max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold mb-10">
          Doctor Manager
        </h1>

        {/* Doctor Form */}

        <div className="grid grid-cols-2 gap-4 mb-6">

          <input
            placeholder="Doctor Name"
            value={name}
            onChange={e => setName(e.target.value)}
            className="input-field"
          />

          <input
            placeholder="Photo URL"
            value={photo}
            onChange={e => setPhoto(e.target.value)}
            className="input-field"
          />

          <input
            placeholder="Specialization"
            value={specialization}
            onChange={e => setSpecialization(e.target.value)}
            className="input-field"
          />

          <input
            placeholder="Department"
            value={department}
            onChange={e => setDepartment(e.target.value)}
            className="input-field"
          />

          <input
            placeholder="Experience"
            value={experience}
            onChange={e => setExperience(e.target.value)}
            className="input-field"
          />

          <input
            placeholder="Languages"
            value={languages}
            onChange={e => setLanguages(e.target.value)}
            className="input-field"
          />

          <input
            placeholder="Registration Number"
            value={registrationNumber}
            onChange={e => setRegistrationNumber(e.target.value)}
            className="input-field"
          />

          <input
            placeholder="Availability Time"
            value={availabilityTime}
            onChange={e => setAvailabilityTime(e.target.value)}
            className="input-field"
          />

          <textarea
            placeholder="Education"
            value={education}
            onChange={e => setEducation(e.target.value)}
            className="input-field col-span-2"
          />

          <textarea
            placeholder="Treatments"
            value={treatments}
            onChange={e => setTreatments(e.target.value)}
            className="input-field col-span-2"
          />

          <textarea
            placeholder="Research Papers"
            value={researchPapers}
            onChange={e => setResearchPapers(e.target.value)}
            className="input-field col-span-2"
          />

        </div>

        <button
          onClick={addDoctor}
          className="bg-blue-600 text-white px-6 py-2 rounded mb-10"
        >
          Add Doctor
        </button>

        {/* Doctor List */}

        <div className="space-y-4">

          {doctors.map(doc => (

            <div
              key={doc.id}
              className="flex justify-between items-center p-4 bg-white shadow rounded"
            >

              <div className="flex items-center gap-4">

                <img
                  src={doc.photo || "https://via.placeholder.com/60"}
                  className="w-14 h-14 rounded-full"
                />

                <div>
                  <div className="font-semibold">{doc.name}</div>
                  <div className="text-sm text-gray-500">
                    {doc.specialization}
                  </div>
                </div>

              </div>

              <button
                onClick={() => deleteDoctor(doc.id)}
                className="bg-red-500 text-white px-4 py-1 rounded"
              >
                Delete
              </button>

            </div>

          ))}

        </div>

      </div>
    </>
  )
}