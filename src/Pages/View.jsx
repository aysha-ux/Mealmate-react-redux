import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useParams } from "react-router-dom"
import { fetchRecipeById } from "../redux/slices/recipeSlice"
import { getIngredients } from "../utils/getIngredients"
import { useState } from "react"
import Swal from "sweetalert2"
import { addToPlan, days, slots } from "../redux/slices/planSlice"

function View() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { selectedRecipe, loading, error } = useSelector(state => state.recipeReducer)
  const [day, setDay] = useState("Monday")
const [slot, setSlot] = useState("breakfast")

const handleAddToPlan = () => {
  dispatch(addToPlan({ day, slot, meal: selectedRecipe }))
  Swal.fire(`Added to ${day} ${slot}`, "", "success")
}

  useEffect(() => {
    dispatch(fetchRecipeById(id))
  }, [id])

  return (
    <div className="container my-4">
      {loading && <h4 className="text-center">Loading...</h4>}
      {error && <h4 className="text-center text-danger">{error}</h4>}
      {selectedRecipe && (
        <div className="row">
          <div className="col-md-4">
            <img src={selectedRecipe.strMealThumb} className="img-fluid rounded" alt={selectedRecipe.strMeal} />
          </div>
          <div className="col-md-8">
            <h3>{selectedRecipe.strMeal}</h3>
            <p className="text-muted">{selectedRecipe.strCategory} | {selectedRecipe.strArea}</p>
            <h5>Ingredients</h5>
            <ul>
              {getIngredients(selectedRecipe).map((item, index) => (
                <li key={index}>{item.measure} {item.name}</li>
              ))}
            </ul>
            <h5>Instructions</h5>
            <p>{selectedRecipe.strInstructions}</p>
          </div>
          <div className="d-flex gap-2 mb-3">
  <select className="form-select w-auto" onChange={(e) => setDay(e.target.value)}>
    {days.map(d => <option key={d}>{d}</option>)}
  </select>
  <select className="form-select w-auto" onChange={(e) => setSlot(e.target.value)}>
    {slots.map(s => <option key={s}>{s}</option>)}
  </select>
  <button onClick={handleAddToPlan} className="btn btn-success">Add to Plan</button>
</div>
        </div>
      )}
    </div>
  )
}
export default View