import { Link, useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import Swal from "sweetalert2"
import { login } from "../redux/slices/authSlice"

function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const email = formData.get("email").trim().toLowerCase()
    const password = formData.get("password")

    const users = JSON.parse(localStorage.getItem("mealmateUsers")) || []
    const found = users.find(u => u.email == email && u.password == password)

    if (found) {
      dispatch(login({ name: found.name, email: found.email }))
      Swal.fire("Login successful", "", "success")
      navigate("/planner")
    } else {
      Swal.fire("Invalid email or password", "", "error")
    }
  }

  return (
    <div className="container d-flex justify-content-center py-5">
      <div className="card p-4 w-100" style={{ maxWidth: "420px" }}>
        <h3 className="fw-bold">Welcome <span className="brand-text">back</span></h3>
        <p className="text-muted">Log in to continue planning.</p>
        <form onSubmit={handleLogin}>
          <label className="form-label fw-semibold">Email</label>
          <input type="email" name="email" className="form-control mb-3" placeholder="Enter your email" required />
          <label className="form-label fw-semibold">Password</label>
          <input type="password" name="password" className="form-control mb-3" placeholder="Enter your password" required />
          <button type="submit" className="btn btn-success w-100">Login</button>
        </form>
        <p className="text-center mt-3 mb-0">
          New here? <Link to="/register" className="brand-text fw-semibold">Create account</Link>
        </p>
      </div>
    </div>
  )
}
export default Login