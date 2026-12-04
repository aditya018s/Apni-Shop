import React from 'react'
import { Link } from 'react-router-dom'

export default function ErrorPage() {
  return (
    <div className='container my-4'>
      <div className="card p-4 p-md-5 text-center rounded-4 shadow-sm border">
        <h1 className="fw-bold text-primary">OOOPS!</h1>
        <h2 className="h4 mb-3">404! Page Not Found</h2>
        <Link to="/" className='btn btn-primary w-auto px-4 m-auto mt-2 rounded-pill'>Back To HomePage</Link>
      </div>

    </div>
  )
}
