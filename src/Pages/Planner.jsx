import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { days, removeFromPlan, slots, undo, redo } from "../redux/slices/planSlice"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import { selectDailyCalories } from "../redux/selectors"

function Planner() {
  const dispatch = useDispatch()
 const { present: plan, past, future } = useSelector(state => state.planReducer)
 const dailyCalories = useSelector(selectDailyCalories)

  return (
    <div className="container my-4">
        <div className="mb-3">
  <button onClick={() => dispatch(undo())} disabled={past.length == 0} className="btn btn-outline-dark me-2">Undo</button>
  <button onClick={() => dispatch(redo())} disabled={future.length == 0} className="btn btn-outline-dark">Redo</button>
</div>
      <table className="table table-bordered text-center">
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
      <h5 className="mt-5">Estimated Calories per Day</h5>
<ResponsiveContainer width="100%" height={300}>
  <BarChart data={dailyCalories}>
    <XAxis dataKey="day" />
    <YAxis />
    <Tooltip />
    <Bar dataKey="calories" fill="#198754" />
  </BarChart>
</ResponsiveContainer>
    </div>
  )
}
export default Planner