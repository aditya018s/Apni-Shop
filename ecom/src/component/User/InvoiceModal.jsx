import React from "react";

export default function InvoiceModal({ order, show, onClose }) {
  if (!show || !order) return null;

  function handlePrint() {
    window.print();
  }

  let subtotal = order.subtotal || order.total || 0;
  let shipping = order.shipping || 0;
  let total = order.total || order.totalAmount || 0;
  let address = order.deliveryAddress || {};

  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.6)", zIndex: 1055 }}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg">
          <div className="modal-header bg-primary text-light d-print-none">
            <h5 className="modal-title fw-bold">
              <i className="bi bi-receipt me-2"></i>Tax Invoice - Order #{order.id}
            </h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>

          <div className="modal-body p-4 p-md-5" id="printable-invoice">
            {/* Invoice Header */}
            <div className="row mb-4 pb-3 border-bottom">
              <div className="col-sm-6">
                <h3 className="text-primary fw-bold mb-1">
                  <i className="bi bi-bag-check me-2"></i>ApniShop
                </h3>
                <p className="text-muted small mb-0">ApniShop Retail Private Limited</p>
                <p className="text-muted small mb-0">A-43, Sector 16, Noida, UP - 201301</p>
                <p className="text-muted small mb-0">Email: support@apnishop.com | Tel: +91 9856321423</p>
                <p className="text-muted small mb-0">GSTIN: 07AAAAA0000A1Z5</p>
              </div>
              <div className="col-sm-6 text-sm-end mt-3 mt-sm-0">
                <h4 className="fw-bold text-dark mb-1">TAX INVOICE</h4>
                <p className="mb-0 text-muted small"><strong>Invoice No:</strong> INV-{order.id}-{new Date(order.date || Date.now()).getFullYear()}</p>
                <p className="mb-0 text-muted small"><strong>Date:</strong> {order.date ? new Date(order.date).toLocaleDateString() : new Date().toLocaleDateString()}</p>
                <p className="mb-0 text-muted small"><strong>Payment Mode:</strong> {order.paymentMode || "COD"}</p>
                <p className="mb-0 text-muted small">
                  <strong>Payment Status:</strong>{" "}
                  <span className={`badge ${order.paymentStatus === "Success" ? "bg-success" : "bg-warning text-dark"}`}>
                    {order.paymentStatus || "Pending"}
                  </span>
                </p>
              </div>
            </div>

            {/* Customer & Shipping Details */}
            <div className="row mb-4">
              <div className="col-sm-6">
                <h6 className="fw-bold text-dark text-uppercase small mb-2">Billed & Shipped To:</h6>
                <p className="fw-bold mb-1">{address.name || "Customer"}</p>
                <p className="mb-0 small text-muted">{address.address}</p>
                <p className="mb-0 small text-muted">{address.city}{address.state ? `, ${address.state}` : ""} - {address.pin}</p>
                <p className="mb-0 small text-muted">Phone: {address.phone || "N/A"}</p>
                <p className="mb-0 small text-muted">Email: {address.email || "N/A"}</p>
              </div>
              <div className="col-sm-6 text-sm-end mt-3 mt-sm-0">
                <h6 className="fw-bold text-dark text-uppercase small mb-2">Order Information:</h6>
                <p className="mb-1 small text-muted"><strong>Order ID:</strong> #{order.id}</p>
                <p className="mb-1 small text-muted"><strong>Order Status:</strong> {order.orderStatus}</p>
                <p className="mb-0 small text-muted"><strong>Delivery:</strong> Standard Surface</p>
              </div>
            </div>

            {/* Order Items Table */}
            <div className="table-responsive mb-4">
              <table className="table table-bordered table-sm">
                <thead className="table-light">
                  <tr>
                    <th style={{ width: "5%" }}>#</th>
                    <th style={{ width: "50%" }}>Item Description</th>
                    <th className="text-center" style={{ width: "15%" }}>Price</th>
                    <th className="text-center" style={{ width: "10%" }}>Qty</th>
                    <th className="text-end" style={{ width: "20%" }}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {(order.products || order.items || []).map((item, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>
                        <span className="fw-bold">{item.name || item.productName}</span>
                        {(item.color || item.size) && (
                          <small className="d-block text-muted">
                            {item.color ? `Color: ${item.color}` : ""} {item.size ? `| Size: ${item.size}` : ""}
                          </small>
                        )}
                      </td>
                      <td className="text-center">&#8377;{item.price}</td>
                      <td className="text-center">{item.qty || item.quantity || 1}</td>
                      <td className="text-end">&#8377;{item.total || ((item.price || 0) * (item.qty || item.quantity || 1))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Price Calculation Summary */}
            <div className="row justify-content-end mb-4">
              <div className="col-sm-6 col-md-5">
                <table className="table table-sm table-borderless">
                  <tbody>
                    <tr>
                      <th className="text-muted fw-normal">Subtotal:</th>
                      <td className="text-end">&#8377;{subtotal}</td>
                    </tr>
                    <tr>
                      <th className="text-muted fw-normal">Shipping:</th>
                      <td className="text-end">&#8377;{shipping}</td>
                    </tr>
                    <tr className="border-top border-dark">
                      <th className="fw-bold fs-6">Grand Total:</th>
                      <td className="text-end fw-bold fs-6 text-primary">&#8377;{total}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Invoice Sign-off */}
            <div className="row pt-4 border-top">
              <div className="col-8">
                <p className="small text-muted mb-0">
                  <em>This is a computer-generated tax invoice and requires no physical signature.</em>
                </p>
                <p className="small text-muted">Thank you for your business!</p>
              </div>
              <div className="col-4 text-end">
                <p className="small fw-bold text-muted mb-4">For ApniShop Retail Pvt Ltd</p>
                <p className="small text-muted mb-0">Authorized Signatory</p>
              </div>
            </div>
          </div>

          <div className="modal-footer d-print-none bg-light">
            <button type="button" className="btn btn-outline-secondary" onClick={onClose}>
              Close
            </button>
            <button type="button" className="btn btn-primary" onClick={handlePrint}>
              <i className="bi bi-printer me-2"></i>Print / Save as PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
