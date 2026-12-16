import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import Swal from "sweetalert2"
import { addToFavourites } from "../redux/slices/favouritesSlice"
import { useEffect, useState } from "react"
import { fetchRecipes, fetchCategories, fetchByCategory, selectAllRecipes } from "../redux/slices/recipeSlice"

function Home() {
  const dispatch = useDispatch()
  const favourites = useSelector(state => state.favouritesReducer)
  const { loading, error, categories } = useSelector(state => state.recipeReducer)
  const allRecipes = useSelector(selectAllRecipes)
  const [searchText, setSearchText] = useState("")
  const [sortType, setSortType] = useState("")

  useEffect(() => {
    dispatch(fetchRecipes())
    dispatch(fetchCategories())
  }, [])

  const handleSearch = () => {
    dispatch(fetchRecipes(searchText))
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
        <input
          type="text"
          className="form-control w-auto flex-grow-1"
          placeholder="Search recipes..."
          onChange={(e) => setSearchText(e.target.value)}
        />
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
                <Link to={`/view/${item.idMeal}`} className="btn btn-sm btn-success">View</Link>
                <button onClick={() => handleFavourite(item)} className="btn btn-sm btn-outline-danger ms-2">Favourite</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {!loading && allRecipes.length == 0 && !error && <h5 className="text-center">No recipes found</h5>}
    </div>
  )
}
export default Home