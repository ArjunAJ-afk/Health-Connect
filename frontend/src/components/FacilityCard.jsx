import { Link } from "react-router-dom"
import hospital1 from "../assets/hospital1.jpg"
import hospital2 from "../assets/hospital2.jpg"

export default function FacilityCard({ facility }) {

  const image = facility.id === 1 ? hospital1 : hospital2

  return (
    <div className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-3 hover:scale-[1.03] border border-gray-100">

      {/* Image Section */}
      <div className="relative h-60 overflow-hidden">
        <img
          src={image}
          alt={facility.name}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-700 ease-out"
        />

        {/* Dark Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

        {/* City Badge */}
        <div className="absolute bottom-4 left-4 bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-white text-sm font-semibold shadow-lg">
          📍 {facility.city}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        <h3 className="text-2xl font-semibold mb-3 group-hover:text-blue-600 transition duration-300">
          {facility.name}
        </h3>

        <p className="text-gray-600 leading-relaxed mb-6 text-sm">
          {facility.description}
        </p>

        <div className="flex justify-between items-center">

          {/* Rating */}
          <span className="text-yellow-500 text-lg tracking-wide font-semibold">
            ★★★★☆
          </span>

          {/* Button */}
          <Link
            to={`/facility/${facility.id}`}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition duration-300 shadow-md hover:shadow-xl"
          >
            View Details
          </Link>

        </div>
      </div>

    </div>
  )
}