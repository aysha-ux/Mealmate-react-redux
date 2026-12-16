import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import Swal from "sweetalert2"
import { addToFavourites } from "../redux/slices/favouritesSlice"
import { useEffect, useState } from "react"
import { fetchRecipes, fetchCategories, fetchByCategory, selectAllRecipes } from "../redux/slices/recipeSlice"
import axios from "axios"
import { addToPlan, days, slots } from "../redux/slices/planSlice"

function Home() {
  const dispatch = useDispatch()
  const favourites = useSelector(state => state.favouritesReducer)
  const { loading, error, categories } = useSelector(state => state.recipeReducer)
  const allRecipes = useSelector(selectAllRecipes)
  const [searchText, setSearchText] = useState("")
  const [sortType, setSortType] = useState("")
const [suggestions, setSuggestions] = useState([])

useEffect(() => {
  if (searchText.trim().length < 2) {
    setSuggestions([])
    return
  }
  const timer = setTimeout(async () => {
    try {
      const result = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchText}`)
      setSuggestions((result.data.meals || []).slice(0, 6))
    } catch (error) {
      setSuggestions([])
    }
  }, 400)
  return () => clearTimeout(timer)
}, [searchText])

  const handleAddToPlan = async (item) => {
  const { value } = await Swal.fire({
    title: "Add to plan",
    html: `
      <select id="day" class="form-select mb-2">${days.map(d => `<option>${d}</option>`).join("")}</select>
      <select id="slot" class="form-select">${slots.map(s => `<option>${s}</option>`).join("")}</select>
    `,
    showCancelButton: true,
    confirmButtonText: "Add",
    preConfirm: () => ({
      day: document.getElementById("day").value,
      slot: document.getElementById("slot").value
    })
  })

  if (value) {
    let meal = item
    if (!item.strIngredient1) {
      const result = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${item.idMeal}`)
      meal = result.data.meals[0]
    }
    dispatch(addToPlan({ day: value.day, slot: value.slot, meal }))
    Swal.fire(`Added to ${value.day} ${value.slot}`, "", "success")
  }
}

  useEffect(() => {
    dispatch(fetchRecipes())
    dispatch(fetchCategories())
  }, [])

 const handleSearch = () => {
  setSuggestions([])
  dispatch(fetchRecipes(searchText))
}

const handleSelect = (name) => {
  setSearchText(name)
  setSuggestions([])
  dispatch(fetchRecipes(name))
}

  const handleCategory = (category) => {
    if (category) {
      dispatch(fetchByCategory(category))
    } else {
      dispatch(fetchRecipes())
    }
  }

  const sortedRecipes = [...allRecipes]
  if (sortType == "az") sortedRecipes.sort((a, b) => a.strMeal.localeCompare(b.strMeal))
  if (sortType == "za") sortedRecipes.sort((a, b) => b.strMeal.localeCompare(a.strMeal))

  const handleFavourite = (item) => {
    if (favourites.find(fav => fav.idMeal == item.idMeal)) {
      Swal.fire("Already in favourites", "", "info")
    } else {
      dispatch(addToFavourites(item))
      Swal.fire("Added to favourites", "", "success")
    }
  }

  return (
    <div className="container my-4">
     
      {loading && <h4 className="text-center">Loading...</h4>}
      {error && <h4 className="text-center text-danger">{error}</h4>}

      <div className="d-flex flex-wrap gap-2 mb-4">
       <div className="position-relative flex-grow-1">
  <input
    type="text"
    className="form-control"
    placeholder="Search recipes..."
    value={searchText}
    onChange={(e) => setSearchText(e.target.value)}
    onKeyDown={(e) => e.key == "Enter" && handleSearch()}
  />
  {suggestions.length > 0 && (
    <ul className="list-group position-absolute w-100 shadow" style={{ zIndex: 10 }}>
      {suggestions.map(item => (
        <li
          key={item.idMeal}
          onClick={() => handleSelect(item.strMeal)}
          className="list-group-item list-group-item-action d-flex align-items-center"
          style={{ cursor: "pointer" }}
        >
          <img src={item.strMealThumb} alt="" width="32" height="32" className="rounded me-2" style={{ objectFit: "cover" }} />
          {item.strMeal}
        </li>
      ))}
    </ul>
  )}
</div>
        <button onClick={handleSearch} className="btn btn-success">Search</button>
        <select className="form-select w-auto" onChange={(e) => handleCategory(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c.idCategory}>{c.strCategory}</option>)}
        </select>
        <select className="form-select w-auto" onChange={(e) => setSortType(e.target.value)}>
          <option value="">Sort</option>
          <option value="az">A - Z</option>
          <option value="za">Z - A</option>
        </select>
      </div>

      <div className="row">
        {sortedRecipes.map(item => (
          <div key={item.idMeal} className="col-6 col-md-3 mb-4">
            <div className="card h-100">
              <img src={item.strMealThumb} className="card-img-top" alt={item.strMeal} />
              <div className="card-body">
                <h6>{item.strMeal}</h6>
                {item.strCategory && <p className="text-muted">{item.strCategory}</p>}
<div className="d-flex flex-wrap gap-1">
  <Link to={`/view/${item.idMeal}`} className="btn btn-sm btn-outline-success">View</Link>
  <button onClick={() => handleAddToPlan(item)} className="btn btn-sm btn-success">+ Plan</button>
  <button onClick={() => handleFavourite(item)} className="btn btn-sm btn-outline-danger">Favourite</button>
</div>              </div>
            </div>
          </div>
        ))}
      </div>

      {!loading && allRecipes.length == 0 && !error && <h5 className="text-center">No recipes found</h5>}
    </div>
  )
}
export default Home