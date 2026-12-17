import { motion } from "framer-motion"

export default function StatsSection() {
  const stats = [
    { number: "150+", label: "Hospitals" },
    { number: "500+", label: "Doctors" },
    { number: "10k+", label: "Appointments Booked" },
    { number: "24/7", label: "Support" }
  ]

  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 py-20 text-white">
      <div className="container mx-auto px-6 grid md:grid-cols-4 gap-10 text-center">

        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-4xl font-bold mb-2">{stat.number}</h3>
            <p className="opacity-80">{stat.label}</p>
          </motion.div>
        ))}

      </div>
    </div>
  )
}