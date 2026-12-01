/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import AdminSidebar from "../../../component/Admin/AdminSidebar";
import InvoiceModal from "../../../component/User/InvoiceModal";

import { getCheckout, updateCheckout, } from "../../../Redux/ActionCreators/CheckoutActionCreator";

import DataTable from "datatables.net-dt";
import "datatables.net-dt/css/dataTables.dataTables.min.css";


export default function AdminCheckoutShowPage() {
  let { id } = useParams()
  let [data, setData] = useState({})
  let [flag, setFlag] = useState(false)
  let [orderStatus, setOrderStatus] = useState("")
  let [paymentStatus, setPaymentStatus] = useState("")
  let [showInvoice, setShowInvoice] = useState(false)


  let CheckoutStateData = useSelector(
    (state) => state.CheckoutStateData,
  );

  let dispatch = useDispatch();
  let navigate = useNavigate()



  function updateRecord() {
    data.orderStatus = orderStatus
    data.paymentStatus = paymentStatus
    dispatch(updateCheckout({ ...data }))
    setFlag(!flag)

  }

  useEffect(() => {
    (() => {
      dispatch(getCheckout());

      if (CheckoutStateData.length) {
        let item = CheckoutStateData.find(x => String(x.id) === String(id))
        if (item){
          setData({ ...item })
          setOrderStatus(item.orderStatus)
          setPaymentStatus(item.paymentStatus)
        }
        else
          navigate("/admin/checkout")
      }

    })();

  }, [CheckoutStateData.length]);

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
                  {data.orderStatus!=="Delivered"?
                  <select className="mt-3 form-select border-primary" value={orderStatus} onChange={(e)=>setOrderStatus(e.target.value)}>
                    <option >Order has Been Placed</option>
                    <option >Order Has been Packed</option>
                    <option >Order is ready to ship </option>
                    <option >Order has Been Shipped</option>
                    <option >Order is in  Transit</option>
                    <option >Order has Been Reached to the Final Delivery Station</option>
                    <option >Order Out for Delivery</option>
                    <option >Order has Been Delivered</option>
                    <option >Delivered</option>
                  </select>:null}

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
                   {data.paymentStatus!=="Done"?
                  <select className="mt-3 form-select border-primary" value={paymentStatus} onChange={(e)=>setPaymentStatus(e.target.value)}>
                    <option>Pending</option>
                    <option>Done</option>
                  </select>:null}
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
                <td colSpan={2}>{data.orderStatus!=="Delivered" || data.paymentStatus==='Pending' ? <button className="btn btn-primary w-100" onClick={updateRecord}>Update Status</button> : null}</td>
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
