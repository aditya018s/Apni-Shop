import React from 'react'
import { Link } from 'react-router-dom'

export default function OrderConfirmation() {
  return (
    <div className='container my-4'>
        <div className="card p-4 p-md-5 text-center rounded-4 shadow-sm border">
            <h1 className="fw-bold text-primary mb-2">Thank You!</h1>
            <h2 className="h4 mb-2">Your Order has been Placed</h2>
            <p className="text-muted mb-4">You can track your order anytime in your Profile page.</p>
            <div className="d-flex flex-wrap justify-content-center gap-2">
              <Link to="/shop" className='btn btn-outline-primary px-4 rounded-pill'>Continue Shopping</Link>
              <Link to="/profile?option=Orders" className='btn btn-primary px-4 rounded-pill'>Track Order</Link>
            </div>
        </div>

    </div>
  )
}
