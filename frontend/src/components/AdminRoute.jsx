import { useEffect, useState } from "react"
import { Navigate } from "react-router-dom"

export default function AdminRoute({ children }) {

  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {

    fetch("http://localhost:5000/api/auth/me", {
      credentials: "include"
    })
      .then(res => res.json())
      .then(data => {

        if (data && data.role === "hospital_admin") {
          setIsAdmin(true)
        }

        setLoading(false)

      })

  }, [])

  if (loading) {
    return <div className="p-20 text-center">Checking access...</div>
  }

  if (!isAdmin) {
    return <Navigate to="/login" />
  }

  return children
}