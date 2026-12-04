/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import AdminSidebar from "../../../component/Admin/AdminSidebar";
import InvoiceModal from "../../../component/User/InvoiceModal";

import { getCheckout } from "../../../Redux/ActionCreators/CheckoutActionCreator";

export default function AdminCheckoutShowPage() {
  let { id } = useParams()
  let [data, setData] = useState({})
  let [orderStatus, setOrderStatus] = useState("")
  let [paymentStatus, setPaymentStatus] = useState("")
  let [saving, setSaving] = useState(false)
  let [statusMessage, setStatusMessage] = useState({ type: "", text: "" })
  let [showInvoice, setShowInvoice] = useState(false)

  let CheckoutStateData = useSelector(
    (state) => state.CheckoutStateData,
  );

  let dispatch = useDispatch();
  let navigate = useNavigate()

  async function updateRecord() {
    if (!data?.id || saving) return
    setSaving(true)
    setStatusMessage({ type: "", text: "" })
    try {
      const response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/checkout/${data.id}`, {
        method: "PUT",
        headers: {
          "content-type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token") || ""}`
        },
        body: JSON.stringify({
          orderStatus,
          paymentStatus
        })
      })
      if (response.status === 401 || response.status === 403) {
        localStorage.clear()
        navigate("/login")
        return
      }
      const updated = await response.json().catch(() => null)
      if (!response.ok || !updated || !updated.id) {
        setStatusMessage({ type: "danger", text: updated?.message || updated?.msg || "Failed to update order status." })
        return
      }
      setData(updated)
      setOrderStatus(updated.orderStatus || orderStatus)
      setPaymentStatus(updated.paymentStatus || paymentStatus)
      setStatusMessage({ type: "success", text: "Order status updated successfully!" })
      dispatch(getCheckout())
    } catch (err) {
      setStatusMessage({ type: "danger", text: "Network error while updating status." })
    } finally {
      setSaving(false)
    }
  }

  useEffect(() => {
    dispatch(getCheckout());
  }, [dispatch]);

  useEffect(() => {
    if (Array.isArray(CheckoutStateData) && CheckoutStateData.length) {
      let item = CheckoutStateData.find(x => x && String(x.id) === String(id))
      if (item) {
        setData({ ...item })
        setOrderStatus(item.orderStatus || "Order has been Placed")
        setPaymentStatus(item.paymentStatus || "Pending")
      }
    }
  }, [CheckoutStateData, id]);

  return (
    <div className="container-fluid my-3">
      <div className="row">
        <div className="col-lg-3">
          <AdminSidebar />
        </div>

        <div className="col-lg-9">
          <div className="d-flex justify-content-between align-items-center bg-primary text-light p-2 mb-3">
            <h5 className="mb-0 text-light">Order Inspection #{data.id}</h5>
            <div>
              <button className="btn btn-sm btn-light me-2" onClick={() => setShowInvoice(true)}>
                <i className="bi bi-printer me-1"></i>Print Invoice
              </button>
              <Link to="/admin/checkout" className="btn btn-sm btn-outline-light">
                <i className='bi bi-arrow-left me-1'></i>Back
              </Link>
            </div>
          </div>
          <table className="table">
            <tbody>
              <tr>
                <th>Id</th>
                <td>{data.id}</td>
              </tr>
              <tr>
                <th>Buyer</th>
                <td>
                  {data.deliveryAddress?.name} <br />
                  {data.deliveryAddress?.phone},{data.deliveryAddress?.email} <br />
                  {data.deliveryAddress?.address} <br />
                  {data.deliveryAddress?.pin},{data.deliveryAddress?.city},{data.deliveryAddress?.state} <br />

                </td>
              </tr>
              <tr>
                <th>OrderStatus</th>
                <td>
                  {data.orderStatus}
                  {data.orderStatus !== "Delivered" ?
                  <select className="mt-3 form-select border-primary" value={orderStatus} onChange={(e)=>setOrderStatus(e.target.value)}>
                    <option value="Order has been Placed">Order has been Placed</option>
                    <option value="Order Has been Packed">Order Has been Packed</option>
                    <option value="Order is ready to ship">Order is ready to ship</option>
                    <option value="Order has Been Shipped">Order has Been Shipped</option>
                    <option value="Order is in Transit">Order is in Transit</option>
                    <option value="Order has Been Reached to the Final Delivery Station">Order has Been Reached to the Final Delivery Station</option>
                    <option value="Order Out for Delivery">Order Out for Delivery</option>
                    <option value="Delivered">Delivered</option>
                  </select> : null}

                </td>
              </tr>
              <tr>
                <th>Payment Mode</th>
                <td>{data.paymentMode}
                </td>
              </tr>
              <tr>
                <th>Payment Status</th>
                <td>{data.paymentStatus}
                   {data.paymentStatus !== "Done" && data.paymentStatus !== "Success" ?
                  <select className="mt-3 form-select border-primary" value={paymentStatus} onChange={(e)=>setPaymentStatus(e.target.value)}>
                    <option value="Pending">Pending</option>
                    <option value="Done">Done</option>
                    <option value="Success">Success</option>
                  </select> : null}
                </td>
              </tr>
              <tr>
                <th>Subtotal Amount</th>
                <td>&#8377;{data.subtotal}</td>
              </tr>
              <tr>
                <th>Shipping Amount</th>
                <td>&#8377;{data.shipping}</td>
              </tr>
              <tr>
                <th>Total Amount</th>
                <td>&#8377;{data.total}</td>
              </tr>
              <tr>
                <th>Date</th>
                <td>{new Date(data.date).toLocaleDateString()}</td>
              </tr>
              <tr>
                <td colSpan={2}>
                  {statusMessage.text && (
                    <div className={`alert alert-${statusMessage.type} py-2 mb-2`}>{statusMessage.text}</div>
                  )}
                  {(data.orderStatus !== "Delivered" || (data.paymentStatus !== "Done" && data.paymentStatus !== "Success")) ? (
                    <button className="btn btn-primary w-100" disabled={saving} onClick={updateRecord}>
                      {saving ? "Updating Status..." : "Update Status"}
                    </button>
                  ) : null}
                </td>
              </tr>
            </tbody>
          </table>
          <h5 className='border border-primary text-center p-2'>Products In This Order</h5>
          <div className='table-responsive'>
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
                  
                </tr>
              </thead>

              <tbody>
                {data.products?.map((p, index) => {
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
                  </tr>
                })}
              </tbody>

            </table>
          </div>
        </div>
      </div>
      <InvoiceModal order={data} show={showInvoice} onClose={() => setShowInvoice(false)} />
    </div>
  );
}
