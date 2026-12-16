import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { days, removeFromPlan, slots, undo, redo, generateWeek } from "../redux/slices/planSlice"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts"
import { setDiet, setCalorieTarget } from "../redux/slices/goalsSlice"
import { selectDailyCalories } from "../redux/selectors"
import { useState } from "react"

function Planner() {
  const dispatch = useDispatch()
  const { present: plan, past, future } = useSelector(state => state.planReducer)
  const dailyCalories = useSelector(selectDailyCalories)
  const [generating, setGenerating] = useState(false)
  const { diet, calorieTarget } = useSelector(state => state.goalsReducer)

  const handleGenerate = async () => {
    setGenerating(true)
    await dispatch(generateWeek())
    setGenerating(false)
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
            className="form-control w-auto"
            value={calorieTarget}
            onChange={(e) => dispatch(setCalorieTarget(e.target.value))}
          />
          <span className="align-self-center">kcal / day</span>
        </div>
        <button onClick={() => dispatch(undo())} disabled={past.length == 0} className="btn btn-outline-secondary me-2">Undo</button>
        <button onClick={() => dispatch(redo())} disabled={future.length == 0} className="btn btn-outline-secondary">Redo</button>
        <button onClick={handleGenerate} disabled={generating} className="btn btn-success ms-3">
          {generating ? "Generating..." : "Generate my week"}
        </button>
      </div>

      <div className="table-responsive">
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
                    {plan[day][slot] ? (
                      <>
                        <img
                          src={plan[day][slot].strMealThumb}
                          alt=""
                          width="60"
                          height="60"
                          className="rounded mb-1"
                          style={{ objectFit: "cover" }}
                        />
                        <br />
                        <Link to={`/view/${plan[day][slot].idMeal}`}>{plan[day][slot].strMeal}</Link>
                        <br />
                        <button onClick={() => dispatch(removeFromPlan({ day, slot }))} className="btn btn-sm btn-danger mt-1">Remove</button>
                      </>
                    ) : "-"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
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