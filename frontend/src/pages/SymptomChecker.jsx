import { useState } from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

export default function SymptomChecker() {

  const [symptom, setSymptom] = useState("")
  const [question, setQuestion] = useState(null)
  const [matchedSymptom, setMatchedSymptom] = useState(null)
  const [result, setResult] = useState(null)

  const handleCheck = async () => {

    setResult(null)

    const res = await fetch("http://localhost:5000/api/symptom-checker/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ symptom })
    })

    const data = await res.json()

    if (data.question) {
      setQuestion(data.question)
      setMatchedSymptom(data.matched_symptom)
    } else {
      setResult(data)
    }
  }

  const answerQuestion = async (answer) => {

    const res = await fetch("http://localhost:5000/api/symptom-checker/answer", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        symptom: matchedSymptom,
        answer: answer
      })
    })

    const data = await res.json()

    if (data.question) {
      setQuestion(data.question)
    } else {
      setQuestion(null)
      setResult(data)
    }
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100 dark:from-slate-950 dark:to-slate-900 py-24">

        <div className="max-w-3xl mx-auto bg-white dark:bg-slate-800 p-10 rounded-2xl shadow-xl">

          <h1 className="text-3xl font-bold mb-8 dark:text-white text-center">
            AI Symptom Checker
          </h1>

          {/* Input */}

          {!question && !result && (
            <div className="space-y-6">

              <input
                type="text"
                placeholder="Enter your symptom..."
                value={symptom}
                onChange={(e) => setSymptom(e.target.value)}
                className="w-full p-4 rounded-lg border dark:bg-slate-900 dark:text-white"
              />

              <button
                onClick={handleCheck}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:scale-105 transition"
              >
                Check Symptom
              </button>

            </div>
          )}

          {/* Question */}

          {question && (
            <div className="space-y-6 text-center">

              <h2 className="text-xl font-semibold dark:text-white">
                {question}
              </h2>

              <div className="flex justify-center gap-6">

                <button
                  onClick={() => answerQuestion("yes")}
                  className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                >
                  Yes
                </button>

                <button
                  onClick={() => answerQuestion("no")}
                  className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  No
                </button>

              </div>

            </div>
          )}

          {/* Result */}

          {result && (
            <div className="text-center space-y-4">

              <h2 className="text-xl font-semibold dark:text-white">
                Recommended Department
              </h2>

              <p className="text-lg text-blue-600 font-bold">
                {result.department}
              </p>

              <h3 className="text-lg dark:text-white">
                Urgency Level
              </h3>

              <p className={`font-bold ${
                result.urgency === "High"
                  ? "text-red-500"
                  : result.urgency === "Medium"
                  ? "text-yellow-500"
                  : "text-green-500"
              }`}>
                {result.urgency}
              </p>

              <button
                onClick={() => {
                  setSymptom("")
                  setResult(null)
                }}
                className="mt-6 px-6 py-2 bg-gray-500 text-white rounded-lg"
              >
                Check Another Symptom
              </button>

            </div>
          )}

        </div>

      </div>

      <Footer />
    </>
  )
}