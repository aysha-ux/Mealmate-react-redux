import { Component } from "react"

class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="text-center mt-5">
          <h3>Something went wrong</h3>
          <button onClick={() => window.location.reload()} className="btn btn-dark mt-3">Reload</button>
        </div>
      )
    }
    return this.props.children
  }
}
export default ErrorBoundary