import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Cart from '../../component/User/Cart'

export default function CheckoutPage() {
  let [selected, setSelected] = useState({
    deliveryAddress: {},
    paymentMode: 'COD'
  })
  let [selectedIndex, setSelectedIndex] = useState(0)
  let [address, setAddress] = useState([])
  let [loading, setLoading] = useState(true)
  let [sessionExpired, setSessionExpired] = useState(false)

  useEffect(() => {
    (async () => {
      try {
        const userId = localStorage.getItem('userid')
        const token = localStorage.getItem('token')
        if (!userId || !token) {
          setSessionExpired(true)
          return
        }
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user/${userId}`, {
          headers: {
            "content-type": "application/json",
            "Authorization": `Bearer ${token}`
          }
        })
        if (response.status === 401 || response.status === 403) {
          localStorage.clear()
          setSessionExpired(true)
          return
        }
        response = await response.json()
        if (response.address && Array.isArray(response.address) && response.address.length > 0) {
          setAddress(response.address)
          setSelectedIndex(0)
          setSelected(prev => ({ ...prev, deliveryAddress: response.address[0] }))
        }
      } catch (err) {
        console.error("Failed to load user addresses:", err)
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  return (
    <>
      <div className="container py-4 my-2">
        <div className="d-flex align-items-center justify-content-between mb-4 pb-2 border-bottom">
          <div>
            <h3 className="fw-bold text-dark m-0">Checkout</h3>
            <p className="text-muted small m-0">Review your order, delivery details, and payment options</p>
          </div>
          <Link to="/cart" className="btn btn-outline-secondary btn-sm rounded-pill px-3">
            <i className="bi bi-arrow-left me-1"></i>Back to Cart
          </Link>
        </div>

        <div className="row g-4">
          {/* Left Column: Address and Payment */}
          <div className="col-lg-6">
            {/* Step 1: Delivery Address */}
            <div className="card border-0 shadow-sm rounded-4 mb-4 overflow-hidden">
              <div className="card-header bg-white border-bottom py-3 d-flex align-items-center justify-content-between">
                <h6 className="fw-bold m-0 text-dark d-flex align-items-center">
                  <span className="badge bg-primary text-white rounded-circle me-2 d-inline-flex align-items-center justify-content-center" style={{ width: 24, height: 24 }}>1</span>
                  Delivery Address
                </h6>
                <Link to="/profile?option=Address" className="btn btn-sm btn-link text-primary text-decoration-none fw-semibold p-0">
                  <i className="bi bi-gear me-1"></i>Manage Addresses
                </Link>
              </div>

              <div className="card-body p-3">
                {loading ? (
                  <div className="text-center py-4 text-muted">
                    <div className="spinner-border spinner-border-sm text-primary me-2" role="status"></div>
                    Loading saved addresses...
                  </div>
                ) : sessionExpired ? (
                  <div className="text-center py-4 bg-light rounded-3 border">
                    <i className="bi bi-shield-lock fs-1 text-warning d-block mb-2"></i>
                    <h6 className="fw-bold text-dark">Session Expired</h6>
                    <p className="small text-muted mb-3">Please sign in again to load your saved delivery addresses.</p>
                    <Link to="/login" className="btn btn-primary btn-sm rounded-pill px-4">
                      Sign In
                    </Link>
                  </div>
                ) : address.length === 0 ? (
                  <div className="text-center py-4 bg-light rounded-3 border">
                    <i className="bi bi-geo-alt fs-1 text-muted d-block mb-2"></i>
                    <h6 className="fw-bold text-dark">No Delivery Address Found</h6>
                    <p className="small text-muted mb-3">Please add a shipping address in your profile to complete this order.</p>
                    <Link to="/profile?option=Address" className="btn btn-primary btn-sm rounded-pill px-4">
                      <i className="bi bi-plus-lg me-1"></i>Add Address in Profile
                    </Link>
                  </div>
                ) : (
                  <div className="d-flex flex-column gap-3">
                    {address.map((item, index) => {
                      const isSelected = selectedIndex === index
                      return (
                        <div
                          key={index}
                          className={`card p-3 rounded-3 transition-all ${
                            isSelected
                              ? 'border-primary bg-primary-subtle shadow-sm'
                              : 'border border-secondary-subtle bg-white hover-shadow'
                          }`}
                          style={{ cursor: 'pointer' }}
                          onClick={() => {
                            setSelectedIndex(index)
                            setSelected({ ...selected, deliveryAddress: item })
                          }}
                        >
                          <div className="d-flex align-items-start justify-content-between">
                            <div className="d-flex align-items-center gap-2 mb-2">
                              <i className={`bi ${isSelected ? 'bi-check-circle-fill text-primary fs-5' : 'bi-circle text-muted fs-5'}`}></i>
                              <span className="fw-bold text-dark">{item.name || `Address #${index + 1}`}</span>
                              {index === 0 && (
                                <span className="badge bg-secondary-subtle text-secondary small" style={{ fontSize: '0.7rem' }}>Default</span>
                              )}
                            </div>
                            <span className="badge bg-light text-muted border small">Deliver Here</span>
                          </div>

                          <div className="ps-4">
                            <p className="text-secondary small mb-1">
                              <i className="bi bi-geo-alt text-primary me-1"></i>
                              {item.address}, {item.city}, {item.state} - <span className="fw-bold">{item.pin}</span>
                            </p>
                            <p className="text-muted small mb-0">
                              <i className="bi bi-telephone me-1"></i>{item.phone}
                              {item.email && <span className="ms-3"><i className="bi bi-envelope me-1"></i>{item.email}</span>}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Step 2: Payment Mode */}
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
              <div className="card-header bg-white border-bottom py-3">
                <h6 className="fw-bold m-0 text-dark d-flex align-items-center">
                  <span className="badge bg-primary text-white rounded-circle me-2 d-inline-flex align-items-center justify-content-center" style={{ width: 24, height: 24 }}>2</span>
                  Payment Method
                </h6>
              </div>

              <div className="card-body p-3">
                <div className="d-flex flex-column gap-3">
                  {/* Option 1: Cash On Delivery */}
                  <div
                    className={`card p-3 rounded-3 transition-all ${
                      selected.paymentMode === 'COD'
                        ? 'border-primary bg-primary-subtle shadow-sm'
                        : 'border border-secondary-subtle bg-white'
                    }`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelected({ ...selected, paymentMode: 'COD' })}
                  >
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center gap-3">
                        <i className={`bi ${selected.paymentMode === 'COD' ? 'bi-check-circle-fill text-primary fs-5' : 'bi-circle text-muted fs-5'}`}></i>
                        <div className="rounded-circle bg-success-subtle text-success d-flex align-items-center justify-content-center" style={{ width: 40, height: 40 }}>
                          <i className="bi bi-cash-stack fs-5"></i>
                        </div>
                        <div>
                          <div className="fw-bold text-dark">Cash on Delivery (COD)</div>
                          <div className="small text-muted">Pay in cash or UPI upon delivery</div>
                        </div>
                      </div>
                      <span className="badge bg-success-subtle text-success">Recommended</span>
                    </div>
                  </div>

                  {/* Option 2: Online Payment */}
                  <div
                    className={`card p-3 rounded-3 transition-all ${
                      selected.paymentMode === 'Net Banking/Card/UPI'
                        ? 'border-primary bg-primary-subtle shadow-sm'
                        : 'border border-secondary-subtle bg-white'
                    }`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelected({ ...selected, paymentMode: 'Net Banking/Card/UPI' })}
                  >
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center gap-3">
                        <i className={`bi ${selected.paymentMode === 'Net Banking/Card/UPI' ? 'bi-check-circle-fill text-primary fs-5' : 'bi-circle text-muted fs-5'}`}></i>
                        <div className="rounded-circle bg-primary-subtle text-primary d-flex align-items-center justify-content-center" style={{ width: 40, height: 40 }}>
                          <i className="bi bi-credit-card-2-front fs-5"></i>
                        </div>
                        <div>
                          <div className="fw-bold text-dark">Online Payment (Cards / UPI / NetBanking)</div>
                          <div className="small text-muted">Instant checkout via Razorpay secure gateway</div>
                        </div>
                      </div>
                      <span className="badge bg-primary-subtle text-primary">Instant</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Cart Items & Order Summary */}
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden sticky-top" style={{ top: "80px" }}>
              <div className="card-header bg-white border-bottom py-3">
                <h6 className="fw-bold m-0 text-dark d-flex align-items-center">
                  <span className="badge bg-primary text-white rounded-circle me-2 d-inline-flex align-items-center justify-content-center" style={{ width: 24, height: 24 }}>3</span>
                  Order Review & Cart Items
                </h6>
              </div>
              <div className="card-body p-3">
                <Cart selected={selected} title="Checkout" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
