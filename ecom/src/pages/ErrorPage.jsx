import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function ErrorPage() {
  let navigate = useNavigate()

  useEffect(() => {
    setTimeout(() => {

      if (localStorage.getItem("login") && window.location.pathname.includes("profile"))
        navigate(0)

      else if (localStorage.getItem("login") && window.location.pathname === "admin" && localStorage.getItem("role") !== "Buye  r")
        navigate(0)

    }, 500)
  }, [])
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
