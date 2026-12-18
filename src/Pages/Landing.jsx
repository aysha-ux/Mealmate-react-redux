import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCalendarDays, faWallet, faListCheck, faLeaf, faFire, faBookOpen } from "@fortawesome/free-solid-svg-icons"
import { fetchRecipes, selectAllRecipes } from "../redux/slices/recipeSlice"

const steps = [
  { no: 1, title: "Pick your diet", text: "Choose vegetarian, vegan, seafood or any." },
  { no: 2, title: "Set your budget", text: "Decide what you want to spend this week." },
  { no: 3, title: "Get your plan", text: "One click fills your 7-day meal plan." }
]

const features = [
  { icon: faWallet, title: "Save money on groceries", text: "Plan first. No impulse buys, no overspending." },
  { icon: faBookOpen, title: "Hundreds of recipes", text: "Search by name, category or ingredient." },
  { icon: faCalendarDays, title: "Weekly planner", text: "Drag your week into breakfast, lunch and dinner." },
  { icon: faListCheck, title: "Smart grocery list", text: "Built from your plan, duplicates merged." },
  { icon: faLeaf, title: "Diet filters", text: "Meals that match what you eat." },
  { icon: faFire, title: "Calorie targets", text: "See your daily calories against your goal." }
]

function Landing() {
  const dispatch = useDispatch()
  const recipes = useSelector(selectAllRecipes)

  useEffect(() => {
    dispatch(fetchRecipes())
  }, [])

  return (
    <>
      <div className="container py-5 mt-4">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-5 mb-lg-0">
            <span className="pill">YOUR 7-DAY MEAL PLAN, IN SECONDS</span>
            <h1 className="hero-title my-4">Eat well, <span className="brand-text">spend less.</span></h1>
            <p className="text-muted fs-5">Plan your week, build your grocery list and stay on budget.</p>
            <Link to="/planner" className="btn btn-success btn-lg me-2">Get started</Link>
            <Link to="/recipes" className="btn btn-outline-secondary btn-lg">Browse recipes</Link>
          </div>
          <div className="col-lg-6">
            <div className="row g-3">
              {recipes.slice(0, 6).map(item => (
                <div key={item.idMeal} className="col-4 ">
                  <img src={item.strMealThumb} alt={item.strMeal} className="hero-img shadow" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="quote-strip text-center py-5 my-4">
  <h2 className="fw-bold px-3">
    Cook what you have. <span className="brand-text">Buy only what you need.</span>
  </h2>
</div>

      <div className="container py-5">
        <h2 className="text-center fw-bold mb-5">Meal planning, made simple.</h2>
        <div className="row text-center shadow p-5">
          {steps.map(step => (
            <div key={step.no} className="col-md-4 mb-4">
              <div className="step-no">{step.no}</div>
              <h5 className="mt-3">{step.title}</h5>
              <p className="text-muted">{step.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="container py-5">
        <h2 className="text-center fw-bold mb-5 ">Why MealMate</h2>
        <div className="row">
          {features.map(item => (
            <div key={item.title} className="col-md-4 mb-4">
              <div className="card h-100 p-4">
                <div className="feature-icon mb-3"><FontAwesomeIcon icon={item.icon} /></div>
                <h5>{item.title}</h5>
                <p className="text-muted mb-0">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="hero text-center p-5 m-4">
        <h2 className="fw-bold">Your next grocery trip starts here.</h2>
        <Link to="/planner" className="btn btn-success btn-lg mt-3">Plan my week</Link>
      </div>
    </>
  )
}
export default Landing