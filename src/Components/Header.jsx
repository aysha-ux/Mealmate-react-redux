import { Link } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { toggleTheme } from "../redux/slices/themeSlice"

function Header() {
    const favourites = useSelector(state => state.favouritesReducer)
    const dispatch = useDispatch()
    const mode = useSelector(state => state.themeReducer.mode)

    return (
        <nav className="navbar bg-success px-4">
            <Link to="/" className="navbar-brand text-white fw-bold">MealMate</Link>
            <Link to="/favourites" className="text-white">Favourites ({favourites.length})</Link>
            <Link to="/planner" className="text-white ms-3">Planner</Link>
            <Link to="/grocery" className="text-white ms-3">Grocery</Link>
            <Link to="/pantry" className="text-white ms-3">Pantry</Link>
            <button onClick={() => dispatch(toggleTheme())} className="btn btn-sm btn-light ms-3">
                {mode == "light" ? "Dark" : "Light"}
            </button>
        </nav>
    )
}
export default Header