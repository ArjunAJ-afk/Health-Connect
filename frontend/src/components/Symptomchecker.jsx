import { useState } from "react"

export default function SymptomChecker() {

  const [symptom, setSymptom] = useState("")
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const checkSymptom = async () => {

    if (!symptom) return

    setLoading(true)

    const res = await fetch("http://localhost:5000/api/symptom-check/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ symptom })
    })

    const data = await res.json()

    setResult(data.recommended_department)

    setLoading(false)
  }

  return (
    <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl max-w-xl mx-auto">

      <h2 className="text-2xl font-bold mb-4 dark:text-white">
        AI Symptom Checker
      </h2>

      <input
        type="text"
        placeholder="Describe your symptoms..."
        value={symptom}
        onChange={(e) => setSymptom(e.target.value)}
        className="w-full p-3 rounded-lg border dark:bg-slate-700 dark:text-white"
      />

      <button
        onClick={checkSymptom}
        className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Check Symptoms
      </button>

      {loading && (
        <p className="mt-4 text-blue-500 animate-pulse">
          AI analyzing symptoms...
        </p>
      )}

      {result && !loading && (
        <p className="mt-4 text-green-600 font-semibold">
          Recommended Department: {result}
        </p>
      )}

    </div>
  )
}