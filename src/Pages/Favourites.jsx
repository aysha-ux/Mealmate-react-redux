import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { removeFromFavourites } from "../redux/slices/favouritesSlice"

function Favourites() {
  const dispatch = useDispatch()
  const favourites = useSelector(state => state.favouritesReducer)

  return (
    <div className="container my-4">
      {favourites.length > 0 ? (
        <div className="row">
          {favourites.map(item => (
            <div key={item.idMeal} className="col-md-3 mb-4">
              <div className="card h-100">
                <img src={item.strMealThumb} className="card-img-top" alt={item.strMeal} />
                <div className="card-body">
                  <h6>{item.strMeal}</h6>
                  <Link to={`/view/${item.idMeal}`} className="btn btn-sm btn-success">View</Link>
                  <button onClick={() => dispatch(removeFromFavourites(item.idMeal))} className="btn btn-sm btn-danger ms-2">Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <h4 className="text-center">No favourites yet</h4>
      )}
    </div>
  )
}
export default Favourites