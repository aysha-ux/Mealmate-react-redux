import { Link } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faHeart, faMoon, faSun } from "@fortawesome/free-solid-svg-icons"
import { toggleTheme } from "../redux/slices/themeSlice"

function Header() {
  const dispatch = useDispatch()
  const favourites = useSelector(state => state.favouritesReducer)
  const mode = useSelector(state => state.themeReducer.mode)

  return (
    <nav className="navbar bg-body shadow-sm px-4 sticky-top">
      <Link to="/" className="navbar-brand fw-bold fs-4 brand-text">MealMate</Link>
      <div className="d-flex flex-wrap align-items-center gap-3">
        <Link to="/recipes" className="nav-link-custom">Recipes</Link>
        <Link to="/planner" className="nav-link-custom">Planner</Link>
        <Link to="/grocery" className="nav-link-custom">Grocery</Link>
        <Link to="/pantry" className="nav-link-custom">Pantry</Link>
        <Link to="/favourites" className="nav-link-custom">
          <FontAwesomeIcon icon={faHeart} className="text-danger" /> ({favourites.length})
        </Link>
        <button onClick={() => dispatch(toggleTheme())} className="btn btn-sm btn-outline-secondary">
          <FontAwesomeIcon icon={mode == "light" ? faMoon : faSun} />
        </button>
      </div>
    </nav>
  )
}
export default Header