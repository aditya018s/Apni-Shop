import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'

import { getCart, deleteCart, updateCart } from "../../Redux/ActionCreators/CartActionCreator"
import { getCheckout } from "../../Redux/ActionCreators/CheckoutActionCreator"

export default function Cart({ title, selected }) {
  let [data, setData] = useState([])
  let [subtotal, setSubtotal] = useState(0)
  let [shipping, setShippng] = useState(0)
  let [total, setTotal] = useState(0)
  let [placingOrder, setPlacingOrder] = useState(false)
  let [couponCode, setCouponCode] = useState("")
  let [couponDiscount, setCouponDiscount] = useState(0)
  let [appliedCoupon, setAppliedCoupon] = useState("")
  let [couponMessage, setCouponMessage] = useState("")
  let [couponSuccess, setCouponSuccess] = useState(false)

  let CartStateData = useSelector(state => state.CartStateData)
  let dispatch = useDispatch()
  let navigate = useNavigate()

  function deleteRecord(id) {
    if (window.confirm("Are you sure you want to remove this item from your cart?")) {
      dispatch(deleteCart({ id: id }))
      let updated = data.filter((x) => x.id !== id)
      setData(updated)
      calculate(updated)
    }
  }

  function updateRecord(id, option) {
    let index = data.findIndex(x => x.id === id)
    if (index === -1) return
    let item = { ...data[index] }

    if ((option === "Dec" && item.qty <= 1) || (option === "Inc" && item.qty >= item.stockQuantity)) {
      return
    }
    let newQty = option === "Dec" ? item.qty - 1 : item.qty + 1
    item.qty = newQty
    item.total = newQty * (item.price || 0)
    let updatedData = [...data]
    updatedData[index] = item
    setData(updatedData)
    calculate(updatedData)
    dispatch(updateCart({ id: item.id, qty: newQty }))
  }

  function loadRazorpayScript() {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true)
        return
      }
      const script = document.createElement("script")
      script.src = "https://checkout.razorpay.com/v1/checkout.js"
      script.onload = () => resolve(true)
      script.onerror = () => resolve(false)
      document.body.appendChild(script)
    })
  }

  async function submitOrder(orderPayload) {
    const token = localStorage.getItem("token")
    const userId = localStorage.getItem("userid")
    if (!token || !userId) {
      localStorage.clear()
      alert("Please sign in to place your order.")
      navigate("/login")
      return false
    }

    setPlacingOrder(true)
    try {
      const res = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/checkout`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(orderPayload)
      })

      if (res.status === 401 || res.status === 403) {
        localStorage.clear()
        alert("Your session has expired. Please sign in again to place your order.")
        navigate("/login")
        return false
      }

      const resData = await res.json().catch(() => null)
      if (!res.ok || !resData || !resData.id) {
        alert(resData?.msg || "Could not place your order. Please try again.")
        return false
      }

      dispatch(getCart())
      dispatch(getCheckout())
      navigate("/order-confirmation")
      return true
    } catch (err) {
      console.error("Order placement error:", err)
      alert("Network error while placing order. Please try again.")
      return false
    } finally {
      setPlacingOrder(false)
    }
  }

  async function placeOrder() {
    if (placingOrder) return
    if (!data.length) {
      alert("Your cart is empty!")
      return
    }
    if (!selected?.deliveryAddress?.address) {
      alert("Please select or add a delivery address first!")
      return
    }

    let isOnlinePayment = selected.paymentMode === "Net Banking/Card/UPI"

    if (isOnlinePayment) {
      try {
        const resScript = await loadRazorpayScript()
        if (!resScript) {
          alert("Razorpay SDK failed to load. Please check your internet connection.")
          return
        }

        // Fetch Razorpay Key
        let keyRes = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/payment/key`, {
          headers: { "Authorization": `Bearer ${localStorage.getItem("token") || ""}` }
        })
        let keyData = await keyRes.json()
        let razorpayKey = keyData.key

        // Create Order on backend
        let orderRes = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/payment/create-order`, {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token") || ""}`
          },
          body: JSON.stringify({
            amount: total,
            email: selected.deliveryAddress.email || ""
          })
        })
        let orderData = await orderRes.json()

        if (orderData.status !== "created") {
          alert("Could not initiate online payment. Please try again or choose COD.")
          return
        }

        // Handle Test/Mock Mode if user hasn't configured live credentials
        if (orderData.mock) {
          const confirmSimulate = window.confirm(
            "Test Mode Detected (Razorpay test keys not configured in backend).\n\nWould you like to simulate a successful payment verification and complete this order?"
          )
          if (!confirmSimulate) return

          await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/payment/verify`, {
            method: "POST",
            headers: {
              "content-type": "application/json",
              "Authorization": `Bearer ${localStorage.getItem("token") || ""}`
            },
            body: JSON.stringify({
              razorpay_payment_id: "pay_test_" + Date.now(),
              razorpay_order_id: orderData.id,
              email: selected.deliveryAddress.email,
              amount: total
            })
          })

          await submitOrder({
            userId: localStorage.getItem("userid"),
            user: localStorage.getItem("userid"),
            orderStatus: "Order has been Placed",
            paymentMode: "Net Banking/Card/UPI",
            paymentStatus: "Success",
            deliveryAddress: selected.deliveryAddress,
            subtotal: subtotal,
            shipping: shipping,
            total: total,
            date: new Date(),
            products: data
          })
          return
        }

        // Open live Razorpay Modal
        const options = {
          key: razorpayKey,
          amount: orderData.amount,
          currency: orderData.currency || "INR",
          name: "ApniShop",
          description: "Payment for order",
          order_id: orderData.id,
          prefill: {
            name: selected.deliveryAddress.name,
            email: selected.deliveryAddress.email,
            contact: selected.deliveryAddress.phone
          },
          handler: async function (response) {
            try {
              await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/payment/verify`, {
                method: "POST",
                headers: {
                  "content-type": "application/json",
                  "Authorization": `Bearer ${localStorage.getItem("token") || ""}`
                },
                body: JSON.stringify({
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_signature: response.razorpay_signature,
                  email: selected.deliveryAddress.email,
                  amount: total
                })
              })

              await submitOrder({
                userId: localStorage.getItem("userid"),
                user: localStorage.getItem("userid"),
                orderStatus: "Order has been Placed",
                paymentMode: "Net Banking/Card/UPI",
                paymentStatus: "Success",
                deliveryAddress: selected.deliveryAddress,
                subtotal: subtotal,
                shipping: shipping,
                total: total,
                date: new Date(),
                products: data
              })
            } catch (vErr) {
              console.error("Verification error:", vErr)
              alert("Payment verification encountered an issue.")
            }
          },
          theme: {
            color: "#0d6efd"
          }
        }

        const paymentObject = new window.Razorpay(options)
        paymentObject.open()
      } catch (err) {
        console.error("Payment initiation error:", err)
        alert("An error occurred during payment initiation.")
      }
    } else {
      // Cash on Delivery
      await submitOrder({
        userId: localStorage.getItem("userid"),
        user: localStorage.getItem("userid"),
        orderStatus: "Order has been Placed",
        paymentMode: "COD",
        paymentStatus: "Pending",
        deliveryAddress: selected.deliveryAddress,
        subtotal: subtotal,
        shipping: shipping,
        total: total,
        date: new Date(),
        products: data
      })
    }
  }

  async function applyCouponCode() {
    if (!couponCode.trim()) {
      setCouponMessage("Please enter a coupon code.")
      setCouponSuccess(false)
      return
    }
    try {
      let res = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/coupon/apply`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token") || ""}`
        },
        body: JSON.stringify({ code: couponCode.trim(), amount: subtotal })
      })
      let resData = await res.json()
      if (resData.valid) {
        setCouponDiscount(resData.discount)
        setAppliedCoupon(resData.code)
        setCouponSuccess(true)
        setCouponMessage(resData.msg)
        setTotal(Math.max(0, subtotal + shipping - resData.discount))
      } else {
        setCouponSuccess(false)
        setCouponMessage(resData.msg || "Invalid coupon code.")
      }
    } catch (err) {
      console.error(err)
      setCouponSuccess(false)
      setCouponMessage("Unable to validate coupon code.")
    }
  }

  function removeCoupon() {
    setCouponDiscount(0)
    setAppliedCoupon("")
    setCouponMessage("")
    setCouponCode("")
    setTotal(subtotal + shipping)
  }

  function calculate(items) {
    let sum = 0
    if (Array.isArray(items)) {
      items.forEach(x => {
        sum += (x.total || (x.qty * x.price) || 0)
      })
    }
    let calculatedShipping = (sum > 0 && sum < 1000) ? 150 : 0
    setShippng(calculatedShipping)
    setSubtotal(sum)
    setTotal(Math.max(0, sum + calculatedShipping - couponDiscount))
  }

  useEffect(() => {
    dispatch(getCart())
  }, [dispatch])

  useEffect(() => {
    if (Array.isArray(CartStateData)) {
      let filtered = CartStateData.filter(x => String(x.user) === String(localStorage.getItem("userid")))
      setData(filtered)
      calculate(filtered)
    }
  }, [CartStateData])

  return (
    <>
      {
        data.length ?
          <>
            <div className="d-none d-md-block table-responsive shadow-sm rounded-4 overflow-hidden border mb-4">
              <table className='table table-hover align-middle mb-0'>
                <thead className="table-light">
                  <tr>
                    {title === "Cart" ? <th style={{ width: "100px" }}>Product</th> : null}
                    <th>Details</th>
                    {title === "Cart" ? <th>Brand</th> : null}
                    <th>Color</th>
                    <th>Size</th>
                    <th>Price</th>
                    <th className="text-center" style={{ width: "140px" }}>Quantity</th>
                    <th>Total</th>
                    {title === "Cart" ? <th className="text-center" style={{ width: "60px" }}></th> : null}
                  </tr>
                </thead>
                <tbody>
                  {
                    data.map(item => {
                      return <tr key={item.id}>
                        {title === "Cart" ? <td>
                          <Link to={`/product/${item.product || item.productId || ''}`} className="d-block text-decoration-none">
                            <img src={item.pic ? `${import.meta.env.VITE_APP_IMAGE_SERVER}${item.pic}` : "/noimage.png"} className='rounded-3 border object-fit-cover' height={60} width={60} alt={item.name} />
                          </Link>
                        </td> : null}
                        <td>
                          <Link to={`/product/${item.product || item.productId || ''}`} className="fw-bold text-dark text-decoration-none d-block">
                            {item.name}
                          </Link>
                          {item.stockQuantity != null && (
                            <small className='text-muted d-block'>({item.stockQuantity} available)</small>
                          )}
                        </td>
                        {title === "Cart" ? <td><span className="badge bg-light text-secondary border">{item.brand || "ApniShop"}</span></td> : null}
                        <td><span className="badge bg-light text-dark border">{item.color}</span></td>
                        <td><span className="badge bg-light text-dark border">{item.size}</span></td>
                        <td className="fw-semibold">&#8377; {Number(item.price || 0).toLocaleString("en-IN")}</td>
                        {title === "Cart" ? <td>
                          <div className="input-group input-group-sm rounded-pill overflow-hidden border mx-auto" style={{ width: 110 }}>
                            <button className='btn btn-light border-0 px-2' onClick={() => updateRecord(item.id, "Dec")}><i className='bi bi-dash'></i></button>
                            <span className='form-control text-center border-0 bg-transparent fw-bold p-0 d-flex align-items-center justify-content-center'>{item.qty}</span>
                            <button className='btn btn-light border-0 px-2' onClick={() => updateRecord(item.id, "Inc")}><i className='bi bi-plus'></i></button>
                          </div>
                        </td> : <td className="text-center fw-bold">{item.qty}</td>}
                        <td className="fw-bold text-primary">&#8377; {Number(item.total || 0).toLocaleString("en-IN")}</td>

                        {title === "Cart" ? <td className="text-center">
                          <button className='btn btn-outline-danger btn-sm rounded-circle' style={{ width: 34, height: 34 }} onClick={() => deleteRecord(item.id)} title="Remove item">
                            <i className='bi bi-trash'></i>
                          </button>
                        </td> : null}
                      </tr>
                    })
                  }
                </tbody>
              </table>
            </div>

            <div className="d-md-none d-flex flex-column gap-3 mb-4">
              {data.map(item => (
                <div key={item.id} className="card border rounded-4 shadow-sm">
                  <div className="card-body p-3">
                    <div className="d-flex gap-3 align-items-start">
                      {title === "Cart" && (
                        <Link to={`/product/${item.product || item.productId || ''}`} className="flex-shrink-0 text-decoration-none">
                          <img
                            src={item.pic ? `${import.meta.env.VITE_APP_IMAGE_SERVER}${item.pic}` : "/noimage.png"}
                            className="rounded-3 border bg-light"
                            style={{ width: 64, height: 64, objectFit: "contain" }}
                            alt={item.name}
                          />
                        </Link>
                      )}
                      <div className="flex-grow-1 min-width-0">
                        <div className="d-flex justify-content-between align-items-start gap-2">
                          <Link to={`/product/${item.product || item.productId || ''}`} className="fw-bold text-dark text-decoration-none text-truncate d-block">
                            {item.name}
                          </Link>
                          {title === "Cart" && (
                            <button className="btn btn-outline-danger btn-sm rounded-circle flex-shrink-0" style={{ width: 30, height: 30, padding: 0 }} onClick={() => deleteRecord(item.id)} title="Remove item">
                              <i className="bi bi-trash"></i>
                            </button>
                          )}
                        </div>
                        {item.stockQuantity != null && (
                          <small className="text-muted d-block mb-1">({item.stockQuantity} available)</small>
                        )}
                        <div className="d-flex flex-wrap gap-1 mt-1">
                          {title === "Cart" && <span className="badge bg-light text-secondary border">{item.brand || "ApniShop"}</span>}
                          <span className="badge bg-light text-dark border">{item.color}</span>
                          <span className="badge bg-light text-dark border">{item.size}</span>
                        </div>
                      </div>
                    </div>

                    <div className="d-flex justify-content-between align-items-center mt-3 pt-2 border-top">
                      <div>
                        <small className="text-muted d-block">&#8377; {Number(item.price || 0).toLocaleString("en-IN")} each</small>
                        <span className="fw-bold text-primary">&#8377; {Number(item.total || 0).toLocaleString("en-IN")}</span>
                      </div>
                      {title === "Cart" ? (
                        <div className="input-group input-group-sm rounded-pill overflow-hidden border" style={{ width: 110 }}>
                          <button className="btn btn-light border-0 px-2" onClick={() => updateRecord(item.id, "Dec")}><i className="bi bi-dash"></i></button>
                          <span className="form-control text-center border-0 bg-transparent fw-bold p-0 d-flex align-items-center justify-content-center">{item.qty}</span>
                          <button className="btn btn-light border-0 px-2" onClick={() => updateRecord(item.id, "Inc")}><i className="bi bi-plus"></i></button>
                        </div>
                      ) : (
                        <span className="badge bg-light text-dark border px-3 py-2">Qty: {item.qty}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className='row'>
              {title === "Cart" && <div className="col-lg-6"></div>}
              <div className={`${title === "Cart" ? "col-lg-6" : "col-12"} mb-4`}>
                <div className="card border-0 bg-light p-3 shadow-sm">
                  <h6 className="fw-bold text-dark mb-2">
                    <i className="bi bi-tag-fill me-2 text-primary"></i>Have a Promo Code?
                  </h6>
                  <p className="small text-muted mb-2">Try <strong>APNI10</strong> for 10% off or <strong>FLAT150</strong> on orders above ₹1,000!</p>
                  {appliedCoupon ? (
                    <div className="alert alert-success d-flex justify-content-between align-items-center py-2 mb-0">
                      <span><i className="bi bi-check-circle-fill me-2"></i>Coupon <strong>{appliedCoupon}</strong> Applied (-&#8377;{couponDiscount})</span>
                      <button type="button" className="btn btn-sm btn-outline-danger" onClick={removeCoupon}>Remove</button>
                    </div>
                  ) : (
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter Promo Code"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      />
                      <button className="btn btn-primary" type="button" onClick={applyCouponCode}>
                        Apply Code
                      </button>
                    </div>
                  )}
                  {couponMessage && !appliedCoupon && (
                    <small className={`d-block mt-2 ${couponSuccess ? 'text-success fw-bold' : 'text-danger'}`}>
                      {couponMessage}
                    </small>
                  )}
                </div>
              </div>
              <div className={title === "Cart" ? "col-lg-6" : "col-12"}>
                <div className="card shadow-sm border-0 rounded-4 p-4">
                  <h6 className="fw-bold text-dark mb-3">Order Summary</h6>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Subtotal</span>
                    <span className="fw-semibold text-dark">&#8377; {Number(subtotal || 0).toLocaleString("en-IN")}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">Estimated Shipping</span>
                    <span className="fw-semibold text-dark">
                      {shipping === 0 ? <span className="text-success">FREE</span> : `₹${shipping}`}
                    </span>
                  </div>
                  {couponDiscount > 0 && (
                    <div className="d-flex justify-content-between mb-2 text-success">
                      <span>Promo Savings ({appliedCoupon})</span>
                      <span className="fw-bold">- &#8377; {Number(couponDiscount).toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  <hr className="my-3" />
                  <div className="d-flex justify-content-between align-items-baseline mb-4">
                    <span className="fw-bold text-dark fs-5">Grand Total</span>
                    <span className="text-primary fs-4 fw-bold">&#8377; {Number(total || 0).toLocaleString("en-IN")}</span>
                  </div>
                  <div>
                    {title === "Cart" ? (
                      <Link to="/checkout" className='btn btn-primary rounded-pill py-3 w-100 fw-semibold shadow-sm d-flex align-items-center justify-content-center gap-2'>
                        <i className="bi bi-shield-lock"></i> Proceed to Checkout
                      </Link>
                    ) : (
                      <button className='btn btn-primary rounded-pill py-3 w-100 fw-semibold shadow-sm d-flex align-items-center justify-content-center gap-2' disabled={placingOrder} onClick={placeOrder}>
                        <i className="bi bi-bag-check"></i> {placingOrder ? "Placing Order..." : "Place Order Now"}
                      </button>
                    )}
                  </div>
                  <div className="text-center mt-3 text-muted small">
                    <i className="bi bi-lock me-1"></i>Guaranteed safe & secure checkout
                  </div>
                </div>
              </div>

            </div>
          </>
          :
          <div className='card shadow-sm border-0 rounded-4 text-center py-5 my-4'>
            <div className="py-4">
              <i className="bi bi-cart-x text-muted opacity-50" style={{ fontSize: "3.5rem" }}></i>
              <h4 className="mt-3 text-dark fw-bold">Your Shopping Cart is Empty</h4>
              <p className="text-muted small mb-4" style={{ maxWidth: "400px", margin: "0 auto" }}>
                Looks like you haven't added anything to your cart yet. Discover trending styles and top offers in our shop!
              </p>
              <Link to="/shop" className="btn btn-primary rounded-pill px-4 py-2 fw-semibold shadow-sm" >
                <i className="bi bi-bag-plus me-2"></i>Explore Products
              </Link>
            </div>
          </div>
      }
    </>
  )
}
