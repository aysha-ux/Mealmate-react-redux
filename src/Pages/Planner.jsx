import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { days, removeFromPlan, slots, undo, redo, generateWeek, clearPlan } from "../redux/slices/planSlice"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts"
import { setDiet, setCalorieTarget } from "../redux/slices/goalsSlice"
import { selectDailyCalories, selectGroceryCost } from "../redux/selectors"
import { useState } from "react"
import Swal from "sweetalert2"
import { setBudget } from "../redux/slices/budgetSlice"
import { currency } from "../utils/prices"
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd"
import { moveMeal } from "../redux/slices/planSlice"

function Planner() {
  const dispatch = useDispatch()
  const { present: plan, past, future } = useSelector(state => state.planReducer)
  const dailyCalories = useSelector(selectDailyCalories)
  const [generating, setGenerating] = useState(false)
  const { diet, calorieTarget } = useSelector(state => state.goalsReducer)
  const budget = useSelector(state => state.budgetReducer.weekly)
const cost = useSelector(selectGroceryCost)
const isEmpty = days.every(day => slots.every(slot => !plan[day][slot]))

const handleDragEnd = (result) => {
  if (!result.destination) return
  const [fromDay, fromSlot] = result.source.droppableId.split("|")
  const [toDay, toSlot] = result.destination.droppableId.split("|")
  dispatch(moveMeal({
    from: { day: fromDay, slot: fromSlot },
    to: { day: toDay, slot: toSlot }
  }))
}

const handleClear = async () => {
  const result = await Swal.fire({
    title: "Clear the whole plan?",
    text: "You can undo this.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, clear"
  })
  if (result.isConfirmed) dispatch(clearPlan())
}

 const handleGenerate = async () => {
  setGenerating(true)
  try {
    const result = await dispatch(generateWeek())
    if (result.payload?.overBudget) {
      Swal.fire("Over budget", "We couldn't fit every meal in your budget. Try a higher budget.", "warning")
    }
  } catch (error) {
    console.log(error)
  } finally {
    setGenerating(false)
  }
}

  return (
    <div className="container my-4">
      <div className="mb-3">
        <div className="d-flex flex-wrap gap-2 mb-3">
          <select className="form-select w-auto" value={diet} onChange={(e) => dispatch(setDiet(e.target.value))}>
            <option value="">Any diet</option>
            <option>Vegetarian</option>
            <option>Vegan</option>
            <option>Seafood</option>
            <option>Chicken</option>
          </select>
         <input
  type="number"
  min="0"
  className="form-control w-auto"
  placeholder="0"
  value={calorieTarget || ""}
  onChange={(e) => dispatch(setCalorieTarget(e.target.value))}
/>
          <span className="align-self-center">kcal / day</span>
           <div className="input-group w-auto">
  <span className="input-group-text">{currency}</span>
 <input
  type="number"
  min="0"
  className="form-control"
  placeholder="0"
  value={budget || ""}
  onChange={(e) => dispatch(setBudget(e.target.value))}
/>
  <span className="input-group-text">budget / week</span>
</div>
        </div>
       
        <button onClick={() => dispatch(undo())} disabled={past.length == 0} className="btn btn-outline-secondary me-2">Undo</button>
        <button onClick={() => dispatch(redo())} disabled={future.length == 0} className="btn btn-outline-secondary">Redo</button>
        <button onClick={handleGenerate} disabled={generating} className="btn btn-success ms-3">
          {generating ? "Generating..." : "Generate my week"}
        </button>
        <button onClick={handleClear} disabled={isEmpty} className="btn btn-outline-danger ms-3">Clear plan</button>
      </div>

      <div className="table-responsive">
        <p className={cost > budget ? "text-danger fw-semibold" : "text-success fw-semibold"}>
  Estimated grocery cost: {currency}{cost} of {currency}{budget}
</p>
       <DragDropContext onDragEnd={handleDragEnd}>
        <p className="text-muted small">Tip: drag a meal to another slot to move or swap it.</p>
  <table className="table table-bordered text-center align-middle">
    <thead>
      <tr>
        <th>Day</th>
        {slots.map(s => <th key={s} className="text-capitalize">{s}</th>)}
      </tr>
    </thead>
    <tbody>
      {days.map(day => (
        <tr key={day}>
          <td className="fw-bold">{day}</td>
          {slots.map(slot => (
            <td key={slot}>
              <Droppable droppableId={`${day}|${slot}`}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`drop-cell ${snapshot.isDraggingOver ? "drop-over" : ""}`}
                  >
                    {plan[day][slot] ? (
                      <Draggable draggableId={`${day}|${slot}`} index={0}>
                        {(drag, dragSnapshot) => (
                          <div
                            ref={drag.innerRef}
                            {...drag.draggableProps}
                            {...drag.dragHandleProps}
                            className={dragSnapshot.isDragging ? "bg-body rounded shadow p-2" : ""}
                          >
                            <Link to={`/view/${plan[day][slot].idMeal}`}>
                              <img
                                src={plan[day][slot].strMealThumb}
                                alt={plan[day][slot].strMeal}
                                width="60"
                                height="60"
                                className="rounded mb-1"
                                style={{ objectFit: "cover" }}
                              />
                            </Link>
                            <br />
                            <small className="fw-semibold">{plan[day][slot].strMeal}</small>
                            <br />
                            <button onClick={() => dispatch(removeFromPlan({ day, slot }))} className="btn btn-sm btn-danger mt-1">Remove</button>
                          </div>
                        )}
                      </Draggable>
                    ) : "-"}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
</DragDropContext>
      </div>

      <h5 className="mt-5">Estimated Calories per Day</h5>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={dailyCalories}>
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="calories" fill="#7CB23A" />
          <ReferenceLine y={calorieTarget} stroke="red" strokeDasharray="4 4" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
export default Planner