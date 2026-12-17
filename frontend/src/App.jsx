import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Register from "./pages/Register"
import Home from "./pages/Home"
import Facilities from "./pages/Facilities"
import FacilityDetail from "./pages/FacilityDetail"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import GovernmentHospitals from "./pages/GovernmentHospitals"
import PrivateHospitals from "./pages/PrivateHospitals"
import Laboratories from "./pages/Laboratories"
import Clinics from "./pages/Clinics"
import ClinicDetail from "./pages/ClinicDetail"
import ClinicBooking from "./pages/ClinicBooking"
import HospitalBooking from "./pages/HospitalBooking"
import SymptomChecker from "./pages/SymptomChecker"
import AIDoctorButton from "./components/AIDoctorButton"
import AdminDashboard from "./pages/AdminDashboard"
import AdminDoctors from "./pages/AdminDoctors"
import AdminRoute from "./components/AdminRoute"

function App() {
  return (
    <Router>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/facility/:id" element={<FacilityDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/government-hospitals" element={<GovernmentHospitals />} />
        <Route path="/private-hospitals" element={<PrivateHospitals />} />
        <Route path="/laboratories" element={<Laboratories />} />
        <Route path="/clinics" element={<Clinics />} />
        <Route path="/clinic/:id" element={<ClinicDetail />} />
        <Route path="/clinic-booking/:clinicId/:doctorId" element={<ClinicBooking />} />
        <Route path="/hospital-booking/:facilityId/:doctorId" element={<HospitalBooking />} />
        <Route path="/symptom-checker" element={<SymptomChecker />} />
        <Route path="/admin/dashboard" element={<AdminRoute> <AdminDashboard />  </AdminRoute>} />
        <Route path="/admin-doctors" element={<AdminDoctors />} />
      </Routes>

      {/* Floating AI Doctor Button */}
      <AIDoctorButton />

    </Router>
  )
}

export default App