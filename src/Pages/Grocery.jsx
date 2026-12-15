import { useState } from "react"
import { useSelector } from "react-redux"
import { selectGroceryList } from "../redux/selectors"

function Grocery() {
  const groceryList = useSelector(selectGroceryList)
  const [checked, setChecked] = useState([])

  const handleCheck = (name) => {
    if (checked.includes(name)) {
      setChecked(checked.filter(item => item != name))
    } else {
      setChecked([...checked, name])
    }
  }

  return (
    <div className="container my-4">
      <h3>Grocery List ({groceryList.length} items)</h3>
      {groceryList.length > 0 ? (
        <ul className="list-group">
          {groceryList.map(item => (
            <li key={item.name} className="list-group-item">
              <input
                type="checkbox"
                className="form-check-input me-2"
                checked={checked.includes(item.name)}
                onChange={() => handleCheck(item.name)}
              />
              <span className={checked.includes(item.name) ? "text-decoration-line-through text-muted" : ""}>
                {item.name} {item.measures.length > 0 && `- ${item.measures.join(" + ")}`}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <h5 className="text-center">Plan some meals first</h5>
      )}
    </div>
  )
}
export default Grocery