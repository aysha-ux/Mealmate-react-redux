import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { addIngredient, removeIngredient, findMatches } from "../redux/slices/pantrySlice"
import { commonIngredients } from "../utils/commonIngredients"

function Pantry() {
  const dispatch = useDispatch()
  const { items, matches, loading } = useSelector(state => state.pantryReducer)
  const [text, setText] = useState("")

  const handleAdd = () => {
    if (text.trim()) {
      dispatch(addIngredient(text.trim().toLowerCase()))
      setText("")
    }
  }

  return (
    <div className="container my-4">
      <div className="d-flex gap-2 mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Add ingredient (e.g. chicken)"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={handleAdd} className="btn btn-success">Add</button>
      </div>
      <div className="mb-3">
  {Object.entries(commonIngredients).map(([group, list]) => (
    <div key={group} className="mb-2">
      <small className="text-muted me-2">{group}:</small>
      {list.map(name => (
        <button
          key={name}
          onClick={() => dispatch(addIngredient(name))}
          disabled={items.includes(name)}
          className="btn btn-sm btn-outline-success me-1 mb-1"
        >
          + {name}
        </button>
      ))}
    </div>
  ))}
</div>

      <div className="mb-3">
        {items.map(item => (
          <span key={item} className="badge bg-secondary me-2 p-2">
            {item}
            <span onClick={() => dispatch(removeIngredient(item))} style={{ cursor: "pointer" }} className="ms-2">x</span>
          </span>
        ))}
      </div>

      {items.length > 0 && (
        <button onClick={() => dispatch(findMatches(items))} className="btn btn-dark mb-4">Find Recipes</button>
      )}

      {loading && <h4 className="text-center">Loading...</h4>}

      <div className="row">
        {matches.map(item => (
          <div key={item.idMeal} className="col-md-3 mb-4">
            <div className="card h-100">
              <img src={item.strMealThumb} className="card-img-top" alt={item.strMeal} />
              <div className="card-body">
                <h6>{item.strMeal}</h6>
               <p className="text-success mb-1">
  {item.missing.length == 0 ? "You have everything!" : `Missing ${item.missing.length} of ${item.total}`}
</p>
{item.missing.length > 0 && (
  <small className="text-muted d-block mb-2">
    Need: {item.missing.slice(0, 4).join(", ")}{item.missing.length > 4 && "..."}
  </small>
)}
                <Link to={`/view/${item.idMeal}`} className="btn btn-sm btn-success">View</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
export default Pantry