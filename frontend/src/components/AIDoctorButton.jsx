import { useState } from "react"
import { motion } from "framer-motion"

export default function AIDoctorButton() {

  const [open, setOpen] = useState(false)
  const [symptom, setSymptom] = useState("")
  const [messages, setMessages] = useState([])
  const [matchedSymptom, setMatchedSymptom] = useState(null)
  const [awaitingAnswer, setAwaitingAnswer] = useState(false)

  const sendSymptom = async () => {

    if (!symptom.trim()) return

    setMessages(prev => [...prev, { sender: "user", text: symptom }])

    const res = await fetch("http://localhost:5000/api/symptom-checker/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symptom })
    })

    const data = await res.json()

    if (data.question) {

      setMessages(prev => [...prev, { sender: "ai", text: data.question }])
      setMatchedSymptom(data.matched_symptom)
      setAwaitingAnswer(true)

    } else {

      setMessages(prev => [
        ...prev,
        { sender: "ai", text: `Recommended Department: ${data.department}` },
        { sender: "ai", text: `Urgency Level: ${data.urgency}` }
      ])

      setAwaitingAnswer(false)
      setMatchedSymptom(null)

    }

    setSymptom("")
  }

  const answer = async (ans) => {

    setMessages(prev => [...prev, { sender: "user", text: ans }])

    setAwaitingAnswer(false)

    const res = await fetch("http://localhost:5000/api/symptom-checker/answer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        symptom: matchedSymptom,
        answer: ans
      })
    })

    const data = await res.json()

    if (data.question) {

      setMessages(prev => [...prev, { sender: "ai", text: data.question }])
      setAwaitingAnswer(true)

    } else {

      setMessages(prev => [
        ...prev,
        { sender: "ai", text: `Recommended Department: ${data.department}` },
        { sender: "ai", text: `Urgency Level: ${data.urgency}` }
      ])

      setMatchedSymptom(null)
      setAwaitingAnswer(false)

    }

  }

  const resetChat = () => {
    setMessages([])
    setSymptom("")
    setMatchedSymptom(null)
    setAwaitingAnswer(false)
  }

  return (
    <>

      {/* Floating Button */}

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-full shadow-2xl z-50"
      >
        🧠 AI Doctor
      </motion.button>


      {/* Chat Popup */}

      {open && (

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-24 right-6 w-96 h-[500px] bg-white dark:bg-slate-800 rounded-2xl shadow-2xl flex flex-col z-50"
        >

          {/* Header */}

          <div className="p-4 border-b dark:border-slate-700 flex justify-between items-center">

            <span className="font-semibold dark:text-white">
              🧠 AI Doctor
            </span>

            <button
              onClick={resetChat}
              className="text-sm text-blue-500"
            >
              Reset
            </button>

          </div>


          {/* Messages */}

          <div className="flex-1 p-4 overflow-y-auto space-y-3">

            {messages.map((msg, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`max-w-[75%] px-4 py-2 rounded-xl text-sm
                ${msg.sender === "user"
                    ? "bg-blue-600 text-white ml-auto"
                    : "bg-slate-200 dark:bg-slate-700 dark:text-white"
                  }`}
              >
                {msg.text}
              </motion.div>

            ))}

          </div>


          {/* Yes / No options */}

          {awaitingAnswer && (

            <div className="flex gap-3 p-3">

              <button
                onClick={() => answer("yes")}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg"
              >
                Yes
              </button>

              <button
                onClick={() => answer("no")}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg"
              >
                No
              </button>

            </div>

          )}


          {/* Input */}

          {!awaitingAnswer && (

            <div className="p-3 border-t dark:border-slate-700 flex gap-2">

              <input
                type="text"
                value={symptom}
                onChange={(e) => setSymptom(e.target.value)}
                placeholder="Describe symptoms..."
                className="flex-1 p-2 rounded border dark:bg-slate-900 dark:text-white"
              />

              <button
                onClick={sendSymptom}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 rounded"
              >
                Send
              </button>

            </div>

          )}

        </motion.div>

      )}

    </>
  )
}