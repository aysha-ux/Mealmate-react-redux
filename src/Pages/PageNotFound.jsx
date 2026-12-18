import { Link } from 'react-router-dom'

function PageNotFound() {
  return (
    <div style={{ height: '90vh' }} className='d-flex justify-content-center align-items-center flex-column text-center px-3'>
      <img src="/not-found.svg" alt="Page not found" style={{ maxWidth: '400px', width: '100%' }} />
      <h1 className='my-4 fs-2'>WE ARE SORRY, LOOK LIKE YOU'RE LOST</h1>
      <Link to="/" className='btn btn-success'>BACK TO HOME</Link>
    </div>
  )
}

export default PageNotFound