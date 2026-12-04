import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { toast, ToastContainer } from "react-toastify"
import InvoiceModal from './InvoiceModal'

import { getCheckout } from "../../Redux/ActionCreators/CheckoutActionCreator"
import { createTestimonial, getTestimonial, updateTestimonial } from "../../Redux/ActionCreators/TestimonialActionCreator"

let dataoptions = {
  message: '',
  star: 5
}

export default function Orders() {
  let [order, setOrder] = useState([])
  let [reviews, setReviews] = useState([])
  let [invoiceOrder, setInvoiceOrder] = useState(null)

  let [option, setOption] = useState([])
  let [showModal, setShowModal] = useState(false)
  let [data, setData] = useState(dataoptions)


  let CheckoutStateData = useSelector(state => state.CheckoutStateData)
  let TestimonialStateData = useSelector(state => state.TestimonialStateData)
  let dispatch = useDispatch()

  //function setcreateOptions(pid){}   // use this one in case of Real BackEnd...

  function setCreateOptions(pid, name) {
    setShowModal(true)
    setOption("Create")
    setData({
      ...dataoptions,
      user: localStorage.getItem("userid"),
      userId: localStorage.getItem("userid"),
      product: pid,
      productId: pid,
      userName: localStorage.getItem("name") || "Customer",
      pname: name
    })
  }

  function setUpdateOptions(pid) {
    setShowModal(true)
    setOption("Update")
    let item = reviews.find(x => String(x.productId || x.product) === String(pid))
    if (item) {
      setData({ ...dataoptions, ...item, product: pid, productId: pid, user: localStorage.getItem("userid"), userId: localStorage.getItem("userid") })
    }
  }

  function getInputData(e) {
    let name = e.target.name
    let value = name === "star" ? parseInt(e.target.value) : e.target.value
    setData({ ...data, [name]: value })
  }

  async function postData(e) {
    e.preventDefault()
    try {
      let payload = {
        productId: data.productId || data.product,
        userId: data.userId || data.user || localStorage.getItem("userid"),
        userName: data.userName || localStorage.getItem("name") || "Customer",
        comment: data.message || "",
        rating: data.star || 5
      }

      let res = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/reviews`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token") || ""}`
        },
        body: JSON.stringify(payload)
      })
      let resJson = await res.json()
      if (resJson.result === 1) {
        toast.success(option === "Create" ? "Your review has been submitted!" : "Your review has been updated!")
        setShowModal(false)
        fetchUserReviews()
      } else {
        toast.error("Could not save review.")
      }
    } catch (err) {
      console.error(err)
      toast.error("Error submitting review.")
    }
  }

  const fetchUserReviews = async () => {
    let uid = localStorage.getItem("userid")
    if (!uid) return
    try {
      let r = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/reviews?userId=${uid}`)
      let list = await r.json()
      if (Array.isArray(list)) {
        setReviews(list.map(x => ({ ...x, product: x.productId, message: x.comment, star: x.rating })))
      }
    } catch (e) {
      console.error("Could not fetch reviews:", e)
    }
  }

  useEffect(() => {
    fetchUserReviews()
  }, [])
  useEffect(() => {
    dispatch(getCheckout())
  }, [dispatch])

  useEffect(() => {
    if (Array.isArray(CheckoutStateData)) {
      let currentUserId = localStorage.getItem("userid")
      setOrder(
        CheckoutStateData
          .filter(x => x && String(x.user?.id || x.user) === String(currentUserId))
          .sort((a, b) => (b.id || 0) - (a.id || 0))
      )
    }
  }, [CheckoutStateData])

  useEffect(() => {
    (() => {
      dispatch(getTestimonial())
      if (TestimonialStateData.length)
        setReviews(TestimonialStateData.filter(x => x.user === localStorage.getItem("userid")))
    })()
  }, [TestimonialStateData.length])

  const stages = [
    { label: "Placed", icon: "bi-check-circle" },
    { label: "Packed", icon: "bi-box-seam" },
    { label: "Shipped", icon: "bi-truck" },
    { label: "Out for Delivery", icon: "bi-geo-alt" },
    { label: "Delivered", icon: "bi-house-door" }
  ]

  function getActiveStage(status) {
    let s = (status || "").toLowerCase()
    if (s.includes("delivered")) return 4
    if (s.includes("out for delivery")) return 3
    if (s.includes("shipped") || s.includes("transit") || s.includes("ready to ship")) return 2
    if (s.includes("pack")) return 1
    return 0
  }

  return (
    <>
      {
        order.length ?
          order.map(item => {
            let activeStage = getActiveStage(item.orderStatus)
            return <div className='card shadow-sm mb-4 border-0 rounded-4 overflow-hidden' key={item.id}>
              <div className="card-header bg-primary text-light d-flex flex-wrap justify-content-between align-items-center gap-2 py-2 py-md-3">
                <span className="fw-bold fs-6"><i className="bi bi-receipt me-2"></i>Order #{item.id}</span>
                <div className="d-flex flex-wrap align-items-center gap-2">
                  <button className="btn btn-sm btn-outline-light" onClick={() => setInvoiceOrder(item)}>
                    <i className="bi bi-file-earmark-pdf me-1"></i>Tax Invoice
                  </button>
                  <span className="badge bg-light text-primary fs-6 text-wrap text-start">{item.orderStatus}</span>
                </div>
              </div>

              <div className="card-body p-3 p-md-4">
                {/* Visual Order Progress Stepper */}
                <div className="mb-4">
                  <h6 className="text-muted fw-bold mb-3"><i className="bi bi-clock-history me-2"></i>Order Timeline</h6>
                  <div className="d-flex justify-content-between position-relative">
                    <div className="progress position-absolute top-50 start-0 w-100 translate-middle-y" style={{ height: "4px", zIndex: 0 }}>
                      <div className="progress-bar bg-success" style={{ width: `${(activeStage / 4) * 100}%` }}></div>
                    </div>
                    {stages.map((stage, idx) => {
                      let isCompleted = idx <= activeStage
                      return (
                        <div key={idx} className="text-center position-relative px-1" style={{ zIndex: 1 }}>
                          <div className={`order-stage-icon rounded-circle d-flex align-items-center justify-content-center mx-auto ${isCompleted ? 'bg-success text-light' : 'bg-secondary text-light'}`} style={{ width: "36px", height: "36px" }}>
                            <i className={`bi ${stage.icon}`}></i>
                          </div>
                          <small className={`order-stage-label d-block mt-2 ${isCompleted ? 'text-success fw-bold' : 'text-muted'}`}>{stage.label}</small>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="d-none d-md-block table-responsive mb-3">
                  <table className='table table-bordered table-sm'>
                    <thead className="table-light">
                      <tr>
                        <th>Order Status</th>
                        <th>Payment Mode</th>
                        <th>Payment Status</th>
                        <th>Subtotal</th>
                        <th>Shipping</th>
                        <th>Total</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><span className="badge bg-info text-dark">{item.orderStatus}</span></td>
                        <td>{item.paymentMode}</td>
                        <td><span className={`badge ${item.paymentStatus === 'Success' ? 'bg-success' : 'bg-warning text-dark'}`}>{item.paymentStatus}</span></td>
                        <td>&#8377; {item.subtotal || item.total}</td>
                        <td>&#8377; {item.shipping || 0}</td>
                        <td className="fw-bold text-primary">&#8377; {item.total}</td>
                        <td>{item.date ? new Date(item.date).toLocaleDateString() : new Date().toLocaleDateString()}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="d-md-none bg-light rounded-3 p-3 mb-3 border">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="badge bg-info text-dark">{item.orderStatus}</span>
                    <span className={`badge ${item.paymentStatus === 'Success' ? 'bg-success' : 'bg-warning text-dark'}`}>{item.paymentMode} • {item.paymentStatus}</span>
                  </div>
                  <div className="d-flex justify-content-between small text-muted mb-1">
                    <span>Subtotal: &#8377; {item.subtotal || item.total}</span>
                    <span>Shipping: &#8377; {item.shipping || 0}</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center pt-2 border-top">
                    <span className="fw-bold text-primary">Total: &#8377; {item.total}</span>
                    <small className="text-muted">{item.date ? new Date(item.date).toLocaleDateString() : new Date().toLocaleDateString()}</small>
                  </div>
                </div>

                <h5 className='border border-primary rounded-3 text-center p-2 fs-6 fw-bold'>Products In This Order</h5>
                <div className='d-none d-md-block table-responsive'>
                  <table className='table table-bordered'>
                    <thead>
                      <tr>
                        <th></th>
                        <th>Name</th>
                        <th>Brand</th>
                        <th>Color</th>
                        <th>Size</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Total</th>
                        <th></th>
                        <th></th>
                      </tr>
                    </thead>

                    <tbody>
                      {item.products?.map((p, index) => {
                        const pid = p.productId || p.product?.id || p.product
                        return <tr key={index}>
                          <td>
                            <Link to={`${import.meta.env.VITE_APP_IMAGE_SERVER}${p.pic}`} target='_blank' rel='noreferrer'>
                              <img src={`${import.meta.env.VITE_APP_IMAGE_SERVER}${p.pic}`} height={50} width={80} alt="" />
                            </Link>
                          </td>
                          <td>{p.name}</td>
                          <td>{p.brand}</td>
                          <td>{p.color}</td>
                          <td>{p.size}</td>
                          <td>&#8377;{p.price}</td>
                          <td>{p.qty}</td>
                          <td>&#8377;{p.total}</td>
                          <td><Link to={`/product/${pid}`} className='btn btn-sm btn-primary'>Buy Again</Link></td>
                          <td>{item.orderStatus === "Delivered" ? (Array.isArray(reviews) && reviews.find(x => String(x.productId || x.product) === String(pid))) ? <button className='btn btn-sm btn-success' onClick={() => setUpdateOptions(pid)}>Update Review</button> : <button className='btn btn-sm btn-primary' onClick={() => setCreateOptions(pid, p.name)}>Write Review</button> : null}</td>
                        </tr>
                      })}
                    </tbody>

                  </table>
                </div>

                <div className="d-md-none d-flex flex-column gap-2 mt-2">
                  {item.products?.map((p, index) => {
                    const pid = p.productId || p.product?.id || p.product
                    return (
                    <div key={index} className="border rounded-3 p-3 bg-white">
                      <div className="d-flex gap-3 align-items-start">
                        <Link to={`/product/${pid}`} className="flex-shrink-0">
                          <img src={`${import.meta.env.VITE_APP_IMAGE_SERVER}${p.pic}`} className="rounded-2 border bg-light" style={{ width: 60, height: 60, objectFit: "contain" }} alt={p.name} />
                        </Link>
                        <div className="flex-grow-1 min-width-0">
                          <div className="fw-bold text-dark text-truncate">{p.name}</div>
                          <div className="d-flex flex-wrap gap-1 my-1">
                            {p.brand && <span className="badge bg-light text-secondary border">{p.brand}</span>}
                            <span className="badge bg-light text-dark border">{p.color}</span>
                            <span className="badge bg-light text-dark border">{p.size}</span>
                          </div>
                          <div className="d-flex justify-content-between align-items-center small mt-1">
                            <span className="text-muted">Qty: {p.qty} × &#8377;{p.price}</span>
                            <span className="fw-bold text-primary">&#8377;{p.total}</span>
                          </div>
                        </div>
                      </div>
                      <div className="d-flex flex-wrap gap-2 mt-2 pt-2 border-top">
                        <Link to={`/product/${pid}`} className="btn btn-sm btn-primary flex-grow-1">Buy Again</Link>
                        {item.orderStatus === "Delivered" && (
                          (Array.isArray(reviews) && reviews.find(x => String(x.productId || x.product) === String(pid))) ? (
                            <button className="btn btn-sm btn-success flex-grow-1" onClick={() => setUpdateOptions(pid)}>Update Review</button>
                          ) : (
                            <button className="btn btn-sm btn-outline-primary flex-grow-1" onClick={() => setCreateOptions(pid, p.name)}>Write Review</button>
                          )
                        )}
                      </div>
                    </div>
                    )
                  })}
                </div>
              </div>
            </div>
          }) :
          <div className='text-center card p-4 p-md-5 rounded-4'>
            No Order History Found
            <Link to="/shop" className='btn btn-primary w-auto px-4 m-auto mt-3'>Shop Now</Link>
          </div>
      }

      <div className={`modal fade ${showModal ? "show d-block" : 'd-none'}`} id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <form onSubmit={postData}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="exampleModalLabel">{option} Review</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="row">

                  <div className="col-12 mb-3">
                    <label>Message*</label>
                    <textarea type="text" name='message' onChange={getInputData} value={data.message} className={`form-control border-primary`} required placeholder='Write Your Revew Here...' rows={5} ></textarea>
                  </div>

                  <div className="col-md-6">
                    <label>Star</label>
                    <select name="star" onChange={getInputData} value={data.star} className='form-select border-primary'>
                      <option>5</option>
                      <option>4</option>
                      <option>3</option>
                      <option>2</option>
                      <option>1</option>
                    </select>
                  </div>

                </div>
              </div>
              <div className="modal-footer">
                <button type="submit" className="btn btn-primary">{option}</button>
              </div>
            </div>
          </form>
        </div>
      </div>
      <InvoiceModal order={invoiceOrder} show={!!invoiceOrder} onClose={() => setInvoiceOrder(null)} />
      <ToastContainer />
    </>
  )
}
