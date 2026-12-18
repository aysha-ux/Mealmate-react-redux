import { Route, Routes } from "react-router-dom"
import Home from "./Pages/Home"
import PageNotFound from "./Pages/PageNotFound"
import Header from "./Components/Header"
import View from "./Pages/View"
import Favourites from "./Pages/Favourites"
import Planner from "./Pages/Planner"
import Grocery from "./Pages/Grocery"
import Pantry from "./Pages/Pantry"
import { lazy, Suspense, useEffect } from "react"
import { useSelector } from "react-redux"
import ErrorBoundary from "./Components/ErrorBoundary"
import ProtectedRoute from "./Components/ProtectedRoute"
import Chatbot from "./Components/Chatbot"



function App() {
  const mode = useSelector(state => state.themeReducer.mode)
  const Home = lazy(() => import("./Pages/Home"))
  const View = lazy(() => import("./Pages/View"))
  const Favourites = lazy(() => import("./Pages/Favourites"))
  const Planner = lazy(() => import("./Pages/Planner"))
  const Grocery = lazy(() => import("./Pages/Grocery"))
  const Pantry = lazy(() => import("./Pages/Pantry"))
  const PageNotFound = lazy(() => import("./Pages/PageNotFound"))
  const Landing = lazy(() => import("./Pages/Landing"))
  const Login = lazy(() => import("./Pages/Login"))
  const Register = lazy(() => import("./Pages/Register"))



  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", mode)
  }, [mode])

  return (
    <>
      <Header />
      <ErrorBoundary>
        <Suspense fallback={<h4 className="text-center mt-5">Loading...</h4>}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/recipes" element={<Home />} />
            <Route path="/view/:id" element={<View />} />
            <Route path="/*" element={<PageNotFound />} />
            <Route path="/favourites" element={<ProtectedRoute><Favourites /></ProtectedRoute>} />
            <Route path="/planner" element={<ProtectedRoute><Planner /></ProtectedRoute>} />
            <Route path="/grocery" element={<ProtectedRoute><Grocery /></ProtectedRoute>} />
            <Route path="/pantry" element={<ProtectedRoute><Pantry /></ProtectedRoute>} />
            <Route path="/" element={<Landing />} />

          </Routes>
        </Suspense>
      </ErrorBoundary>
      <Chatbot />


    </>
  )
}
export default App