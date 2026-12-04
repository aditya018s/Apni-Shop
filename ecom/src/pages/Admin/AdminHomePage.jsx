import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import AdminSidebar from '../../component/Admin/AdminSidebar'
import { getCheckout } from '../../Redux/ActionCreators/CheckoutActionCreator'
import { getProduct } from '../../Redux/ActionCreators/ProductActionCreator'
import { getUser } from '../../Redux/ActionCreators/UserActionCreator'

export default function AdminHomePage() {
  let [profile, setProfile] = useState({})

  let CheckoutStateData = useSelector(state => state.CheckoutStateData)
  let ProductStateData = useSelector(state => state.ProductStateData)
  let UserStateData = useSelector(state => state.UserStateData)
  let dispatch = useDispatch()

  useEffect(() => {
    dispatch(getCheckout())
    dispatch(getProduct())
    dispatch(getUser())

    let uid = localStorage.getItem('userid')
    if (uid) {
      fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user/${uid}`, {
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("token") || ""}`
        }
      })
        .then(res => res.json())
        .then(data => setProfile(data))
        .catch(err => console.error(err))
    }
  }, [dispatch])

  // Compute Metrics
  let orders = Array.isArray(CheckoutStateData) ? CheckoutStateData.filter(x => x && x.id) : []
  let products = Array.isArray(ProductStateData) ? ProductStateData.filter(x => x && x.id) : []
  let users = Array.isArray(UserStateData) ? UserStateData.filter(x => x && x.id) : []

  let totalRevenue = orders.reduce((sum, o) => sum + (o.total || o.totalAmount || 0), 0)
  let lowStockProducts = products.filter(p => (p.stockQuantity != null && p.stockQuantity <= 5) || !p.stock)

  return (
    <div className="container-fluid my-4">
      <div className="row">
        <div className="col-lg-3 mb-3">
          <AdminSidebar />
        </div>

        <div className="col-lg-9">
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
            <div>
              <h4 className="fw-bold text-dark mb-1">
                <i className="bi bi-speedometer2 me-2 text-primary"></i>Admin Overview
              </h4>
              <p className="text-muted mb-0">Welcome back, {profile.name || localStorage.getItem("name") || "Administrator"}</p>
            </div>
            <div>
              <Link to="/admin/product/create" className="btn btn-primary me-2">
                <i className="bi bi-plus-circle me-1"></i> Add Product
              </Link>
            </div>
          </div>

          {/* KPI Summary Cards */}
          <div className="row g-3 mb-4">
            <div className="col-sm-6 col-xl-3">
              <div className="card shadow-sm border-0 border-start border-primary border-4 p-3 bg-white">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <span className="text-muted small fw-bold">TOTAL REVENUE</span>
                    <h4 className="fw-bold text-dark mt-1 mb-0">&#8377;{Math.round(totalRevenue).toLocaleString()}</h4>
                  </div>
                  <div className="rounded-circle bg-light p-3 text-primary">
                    <i className="bi bi-currency-rupee fs-4"></i>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-sm-6 col-xl-3">
              <div className="card shadow-sm border-0 border-start border-success border-4 p-3 bg-white">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <span className="text-muted small fw-bold">TOTAL ORDERS</span>
                    <h4 className="fw-bold text-dark mt-1 mb-0">{orders.length}</h4>
                  </div>
                  <div className="rounded-circle bg-light p-3 text-success">
                    <i className="bi bi-bag-check fs-4"></i>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-sm-6 col-xl-3">
              <div className="card shadow-sm border-0 border-start border-warning border-4 p-3 bg-white">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <span className="text-muted small fw-bold">PRODUCTS</span>
                    <h4 className="fw-bold text-dark mt-1 mb-0">{products.length}</h4>
                  </div>
                  <div className="rounded-circle bg-light p-3 text-warning">
                    <i className="bi bi-boxes fs-4"></i>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-sm-6 col-xl-3">
              <div className="card shadow-sm border-0 border-start border-info border-4 p-3 bg-white">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <span className="text-muted small fw-bold">CUSTOMERS</span>
                    <h4 className="fw-bold text-dark mt-1 mb-0">{users.length}</h4>
                  </div>
                  <div className="rounded-circle bg-light p-3 text-info">
                    <i className="bi bi-people fs-4"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Low Stock Warning Alert if any */}
          {lowStockProducts.length > 0 && (
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-header bg-danger text-light fw-bold py-2 d-flex justify-content-between align-items-center">
                <span><i className="bi bi-exclamation-triangle-fill me-2"></i>Low Stock / Out of Stock Alert ({lowStockProducts.length})</span>
                <Link to="/admin/product" className="btn btn-sm btn-light">Manage Products</Link>
              </div>
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-hover table-sm mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>ID</th>
                        <th>Product Name</th>
                        <th>Brand</th>
                        <th>Price</th>
                        <th>Quantity Remaining</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {lowStockProducts.slice(0, 5).map(p => (
                        <tr key={p.id}>
                          <td>{p.id}</td>
                          <td className="fw-bold">{p.name}</td>
                          <td>{p.brand}</td>
                          <td>&#8377;{p.finalPrice}</td>
                          <td className="text-danger fw-bold">{p.stockQuantity || 0}</td>
                          <td><span className="badge bg-danger">{p.stock ? "Low Stock" : "Out of Stock"}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Recent Orders Section */}
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center border-bottom">
              <h6 className="fw-bold text-dark mb-0"><i className="bi bi-clock-history me-2 text-primary"></i>Recent Orders</h6>
              <Link to="/admin/checkout" className="btn btn-sm btn-outline-primary">View All Orders</Link>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Payment Mode</th>
                      <th>Payment Status</th>
                      <th>Order Status</th>
                      <th>Total</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.length === 0 ? (
                      <tr>
                        <td colSpan="7" className="text-center py-4 text-muted">No orders placed yet.</td>
                      </tr>
                    ) : (
                      orders.slice(0, 5).map(o => (
                        <tr key={o.id}>
                          <td className="fw-bold">#{o.id}</td>
                          <td>{o.deliveryAddress?.name || (o.user?.name || "Customer")}</td>
                          <td>{o.paymentMode}</td>
                          <td>
                            <span className={`badge ${o.paymentStatus === "Success" ? "bg-success" : "bg-warning text-dark"}`}>
                              {o.paymentStatus || "Pending"}
                            </span>
                          </td>
                          <td>
                            <span className="badge bg-primary">{o.orderStatus}</span>
                          </td>
                          <td className="fw-bold">&#8377;{o.total || o.totalAmount}</td>
                          <td>
                            <Link to={`/admin/checkout/show/${o.id}`} className="btn btn-sm btn-outline-primary">
                              <i className="bi bi-eye"></i>
                            </Link>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
