import React from 'react'
import { Link } from 'react-router-dom'

export default function OrderConfirmation() {
  return (
    <div className='container my-3'>
        <div className="card p-5 text-center">
            <h1>Thank You !!!!</h1>
            <h1>Your Order has been Placed </h1>
            <h3>You can Track Your Order in Profile Page</h3>
            <Link to="/shop" className='btn btn-primary w-25 m-auto mt-2'>Shop</Link>
            <Link to="/profile?option=Orders" className='btn btn-primary w-25 m-auto mt-2'>Profile</Link>
        </div>

    </div>
  )
}
