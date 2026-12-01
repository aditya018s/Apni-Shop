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
    <div className='container my-3'>
      <div className="card p-5 text-center">
        <h1>OOOPS!!!!</h1>
        <h1>404! Page Not Found!!!!</h1>
        <Link to="/" className='btn btn-primary w-25 m-auto mt-2'>Back To HomePage</Link>
      </div>

    </div>
  )
}
