import { Link, useNavigate } from "react-router-dom"
import Swal from "sweetalert2"

function Register() {
  const navigate = useNavigate()

  const handleRegister = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const name = formData.get("name").trim()
    const email = formData.get("email").trim().toLowerCase()
    const password = formData.get("password")

    const users = JSON.parse(localStorage.getItem("mealmateUsers")) || []

    if (users.find(u => u.email == email)) {
      Swal.fire("This email is already registered", "", "warning")
      return
    }

    users.push({ name, email, password })
    localStorage.setItem("mealmateUsers", JSON.stringify(users))
    Swal.fire("Registration successful", "Please log in", "success")
    navigate("/login")
  }

  return (
    <div className="container d-flex justify-content-center py-5">
      <div className="card p-4 w-100" style={{ maxWidth: "420px" }}>
        <h3 className="fw-bold">Create <span className="brand-text">account</span></h3>
        <p className="text-muted">Start planning your week.</p>
        <form onSubmit={handleRegister}>
          <label className="form-label fw-semibold">Full Name</label>
          <input name="name" className="form-control mb-3" placeholder="Enter your full name" required />
          <label className="form-label fw-semibold">Email</label>
          <input type="email" name="email" className="form-control mb-3" placeholder="Enter your email" required />
          <label className="form-label fw-semibold">Password</label>
          <input type="password" name="password" className="form-control mb-3" placeholder="Create a password" minLength="6" required />
          <button type="submit" className="btn btn-success w-100">Create Account</button>
        </form>
        <p className="text-center mt-3 mb-0">
          Already have an account? <Link to="/login" className="brand-text fw-semibold">Login</Link>
        </p>
      </div>
    </div>
  )
}
export default Register