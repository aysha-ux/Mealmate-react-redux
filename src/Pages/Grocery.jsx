import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { selectToBuy, selectAlreadyHave, selectToBuyCost } from "../redux/selectors"
import { setBudget } from "../redux/slices/budgetSlice"
import { currency } from "../utils/prices"
import { mergeMeasures } from "../utils/mergeMeasures"

function Grocery() {
  const dispatch = useDispatch()
  const groceryList = useSelector(selectToBuy)
  const haveList = useSelector(selectAlreadyHave)
  const cost = useSelector(selectToBuyCost)
  const budget = useSelector(state => state.budgetReducer.weekly)
  const [checked, setChecked] = useState([])
const percent = budget > 0 ? Math.min((cost / budget) * 100, 100) : 0

  const handleCheck = (name) => {
    if (checked.includes(name)) {
      setChecked(checked.filter(item => item != name))
    } else {
      setChecked([...checked, name])
    }
  }

  return (
    <div className="container my-4">
      <div className="mb-4">
        <div className="d-flex justify-content-between align-items-center">
          <h5>Estimated cost: {currency}{cost}</h5>
          <div className="d-flex align-items-center gap-2">
            <span>Budget:</span>
            <input
              type="number"
              className="form-control w-auto"
value={budget || ""}
              onChange={(e) => dispatch(setBudget(e.target.value))}
            />
          </div>
        </div>
        <div className="progress mt-2">
          <div
            className={`progress-bar ${cost > budget ? "bg-danger" : "bg-success"}`}
            style={{ width: `${percent}%` }}
          ></div>
        </div>
        <p className={cost > budget ? "text-danger" : "text-success"}>
          {cost > budget ? `Over budget by ${currency}${cost - budget}` : `${currency}${budget - cost} left`}
        </p>
      </div>

      <h3>Grocery List ({groceryList.length} items)</h3>
      {groceryList.length > 0 ? (
        <ul className="list-group">
          {groceryList.map(item => (
            <li key={item.name} className="list-group-item d-flex align-items-center">
              <input
                type="checkbox"
                className="form-check-input me-2"
                checked={checked.includes(item.name)}
                onChange={() => handleCheck(item.name)}
              />
              <img
                src={`https://www.themealdb.com/images/ingredients/${encodeURIComponent(item.name)}-Small.png`}
                alt={item.name}
                width="40"
                height="40"
                className="me-2"
                onError={(e) => e.target.style.display = "none"}
              />
              <span className={checked.includes(item.name) ? "text-decoration-line-through text-muted" : ""}>
{item.name} {item.measures.length > 0 && `- ${mergeMeasures(item.measures)}`}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <h5 className="text-center">
          {haveList.length > 0 ? "You already have everything!" : "Plan some meals first"}
        </h5>
      )}

      {haveList.length > 0 && (
        <div className="mt-4">
          <h6 className="text-muted">Already in your pantry ({haveList.length})</h6>
          <p className="text-muted">{haveList.map(item => item.name).join(", ")}</p>
        </div>
      )}
    </div>
  )
}
export default Grocery