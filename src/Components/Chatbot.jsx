import { useEffect, useRef, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faComments, faXmark, faPaperPlane } from "@fortawesome/free-solid-svg-icons"
import { addToPlan, undo, redo, clearPlan, generateWeek, days, slots } from "../redux/slices/planSlice"
import { setBudget } from "../redux/slices/budgetSlice"
import { setDiet } from "../redux/slices/goalsSlice"
import { addIngredient } from "../redux/slices/pantrySlice"
import { selectToBuyCost } from "../redux/selectors"
import { currency } from "../utils/prices"

const suggestions = ["Generate my week", "Add chicken curry to Monday dinner", "Set budget to 3000", "Show grocery list"]

function Chatbot() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const cost = useSelector(selectToBuyCost)
  const budget = useSelector(state => state.budgetReducer.weekly)

  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [busy, setBusy] = useState(false)
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I can plan your week. Try one of the suggestions below, or type 'help'." }
  ])
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, open])

  const runCommand = async (input) => {
    const text = input.toLowerCase().trim()
    const day = days.find(d => text.includes(d.toLowerCase()))
    const slot = slots.find(s => text.includes(s))

    // add <recipe> to <day> <slot>   |   add <ingredient> to pantry
    const addMatch = text.match(/^add (.+?) to (.+)$/)
    if (addMatch) {
      const name = addMatch[1]
      if (addMatch[2].includes("pantry")) {
        dispatch(addIngredient(name))
        return `Added ${name} to your pantry.`
      }
      if (!day) return "Tell me which day, for example: add pasta to Monday dinner."
      const result = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`)
      const found = result.data.meals
      if (!found) return `I couldn't find a recipe called "${name}".`
      dispatch(addToPlan({ day, slot: slot || "dinner", meal: found[0] }))
      return `Added ${found[0].strMeal} to ${day} ${slot || "dinner"}.`
    }

    if (text.includes("generate") || text.includes("plan my week")) {
      const result = await dispatch(generateWeek())
      return result.payload?.overBudget
        ? "I filled your week, but it goes over budget. Try raising the budget."
        : "Done! I filled your empty slots within your budget."
    }

    if (text.includes("clear")) {
      dispatch(clearPlan())
      return "Plan cleared. Say 'undo' to bring it back."
    }
    if (text.includes("undo")) {
      dispatch(undo())
      return "Undone."
    }
    if (text.includes("redo")) {
      dispatch(redo())
      return "Redone."
    }

    if (text.includes("budget")) {
      const number = text.match(/\d+/)
      if (number) {
        dispatch(setBudget(number[0]))
        return `Weekly budget set to ${currency}${number[0]}.`
      }
      return `Your weekly budget is ${currency}${budget}.`
    }

    if (text.includes("diet")) {
      const diet = ["Vegetarian", "Vegan", "Seafood", "Chicken"].find(d => text.includes(d.toLowerCase()))
      dispatch(setDiet(diet || ""))
      return diet ? `Diet set to ${diet}.` : "Diet cleared. Any diet is fine now."
    }

    if (text.includes("cost") || text.includes("how much")) {
      return `Your estimated grocery cost is ${currency}${cost} of your ${currency}${budget} budget.`
    }

    const pages = { grocery: "/grocery", planner: "/planner", pantry: "/pantry", favourite: "/favourites", recipes: "/recipes" }
    const page = Object.keys(pages).find(key => text.includes(key))
    if (page && (text.includes("show") || text.includes("open") || text.includes("go"))) {
      navigate(pages[page])
      return `Opening ${page}.`
    }

    return "I can do these:\n• add pasta to Monday dinner\n• add chicken to pantry\n• generate my week\n• set budget to 3000\n• set diet to vegan\n• clear plan / undo / redo\n• how much is my grocery cost\n• show grocery list"
  }

  const send = async (text) => {
    if (!text.trim() || busy) return
    setMessages(prev => [...prev, { from: "user", text }])
    setInput("")
    setBusy(true)
    try {
      const reply = await runCommand(text)
      setMessages(prev => [...prev, { from: "bot", text: reply }])
    } catch (error) {
      setMessages(prev => [...prev, { from: "bot", text: "Something went wrong. Please try again." }])
    } finally {
      setBusy(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    send(input)
  }

  return (
    <>
      {open && (
        <div className="card chatbot shadow-lg">
          <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
            <span className="fw-bold">MealMate Assistant</span>
            <FontAwesomeIcon icon={faXmark} onClick={() => setOpen(false)} style={{ cursor: "pointer" }} />
          </div>

          <div className="chat-body p-3">
            {messages.map((m, index) => (
              <div key={index} className={`d-flex mb-2 ${m.from == "user" ? "justify-content-end" : ""}`}>
                <span
                  className={`chat-bubble ${m.from == "user" ? "bg-success text-white" : "bg-body-secondary"}`}
                  style={{ whiteSpace: "pre-line" }}
                >
                  {m.text}
                </span>
              </div>
            ))}
            {busy && <small className="text-muted">Typing...</small>}
            <div ref={endRef}></div>
          </div>

<div className="px-3 pb-2 chat-chips">
                {suggestions.map(s => (
              <button key={s} onClick={() => send(s)} className="btn btn-sm btn-outline-success">{s}</button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="d-flex gap-2 p-3 pt-1">
            <input
              className="form-control"
              placeholder="Type a command..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="btn btn-success">
              <FontAwesomeIcon icon={faPaperPlane} />
            </button>
          </form>
        </div>
      )}

      <button onClick={() => setOpen(!open)} className="btn btn-success rounded-circle chat-fab shadow">
        <FontAwesomeIcon icon={open ? faXmark : faComments} />
      </button>
    </>
  )
}
export default Chatbot