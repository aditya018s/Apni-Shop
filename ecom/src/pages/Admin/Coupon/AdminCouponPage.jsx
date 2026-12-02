import React, { useEffect, useState } from "react";
import AdminSidebar from "../../../component/Admin/AdminSidebar";

export default function AdminCouponPage() {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });

  const [newCoupon, setNewCoupon] = useState({
    code: "",
    discountType: "percentage", // "percentage" or "flat"
    discountValue: "",
    minOrderAmount: "",
    status: true,
  });

  const backendUrl = import.meta.env.VITE_APP_BACKEND_SERVER;

  async function fetchCoupons() {
    setLoading(true);
    try {
      const res = await fetch(`${backendUrl}/coupon`, {
        headers: { "Authorization": `Bearer ${localStorage.getItem("token") || ""}` },
      });
      if (res.ok) {
        const data = await res.json();
        setCoupons(data);
      }
    } catch (err) {
      console.error("Failed to fetch coupons:", err);
      showAlert("danger", "Could not load coupons. Please ensure the backend is running.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCoupons();
  }, []);

  function showAlert(type, message) {
    setAlert({ type, message });
    setTimeout(() => {
      setAlert({ type: "", message: "" });
    }, 4000);
  }

  async function handleToggleStatus(coupon) {
    try {
      const updatedStatus = !coupon.status;
      const res = await fetch(`${backendUrl}/coupon/${coupon.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token") || ""}`,
        },
        body: JSON.stringify({ status: updatedStatus }),
      });
      if (res.ok) {
        setCoupons((prev) =>
          prev.map((c) => (c.id === coupon.id ? { ...c, status: updatedStatus } : c))
        );
        showAlert("success", `Coupon "${coupon.code}" status updated!`);
      } else {
        showAlert("danger", "Failed to update coupon status.");
      }
    } catch (err) {
      console.error("Error toggling status:", err);
      showAlert("danger", "Error updating coupon status.");
    }
  }

  async function handleDelete(id, code) {
    if (!window.confirm(`Are you sure you want to delete coupon "${code}"?`)) {
      return;
    }
    try {
      const res = await fetch(`${backendUrl}/coupon/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${localStorage.getItem("token") || ""}` },
      });
      if (res.ok) {
        setCoupons((prev) => prev.filter((c) => c.id !== id));
        showAlert("success", `Coupon "${code}" deleted successfully.`);
      } else {
        showAlert("danger", "Failed to delete coupon.");
      }
    } catch (err) {
      console.error("Error deleting coupon:", err);
      showAlert("danger", "Error deleting coupon.");
    }
  }

  async function handleCreateCoupon(e) {
    e.preventDefault();
    if (!newCoupon.code.trim()) {
      showAlert("warning", "Please enter a coupon code.");
      return;
    }
    const val = parseFloat(newCoupon.discountValue);
    if (isNaN(val) || val <= 0) {
      showAlert("warning", "Please enter a valid discount value greater than 0.");
      return;
    }

    const payload = {
      code: newCoupon.code.trim().toUpperCase(),
      discountPercentage: newCoupon.discountType === "percentage" ? val : 0,
      flatDiscount: newCoupon.discountType === "flat" ? val : 0,
      minOrderAmount: newCoupon.minOrderAmount ? parseFloat(newCoupon.minOrderAmount) : 0,
      status: newCoupon.status,
    };

    try {
      const res = await fetch(`${backendUrl}/coupon`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token") || ""}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const created = await res.json();
        setCoupons((prev) => [...prev, created]);
        setShowAddForm(false);
        setNewCoupon({
          code: "",
          discountType: "percentage",
          discountValue: "",
          minOrderAmount: "",
          status: true,
        });
        showAlert("success", `Coupon "${created.code}" created successfully!`);
      } else {
        showAlert("danger", "Failed to create coupon.");
      }
    } catch (err) {
      console.error("Error creating coupon:", err);
      showAlert("danger", "Error creating coupon.");
    }
  }

  return (
    <div className="container-fluid my-3">
      <div className="row">
        <div className="col-lg-3">
          <AdminSidebar />
        </div>

        <div className="col-lg-9">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center py-3">
              <h5 className="mb-0">
                <i className="bi bi-percent me-2"></i>Coupon & Promo Code Management
              </h5>
              <button
                className={`btn btn-sm ${showAddForm ? "btn-light text-primary" : "btn-warning text-dark"} fw-semibold`}
                onClick={() => setShowAddForm(!showAddForm)}
              >
                <i className={`bi ${showAddForm ? "bi-x-lg" : "bi-plus-lg"} me-1`}></i>
                {showAddForm ? "Close Form" : "Create Coupon"}
              </button>
            </div>

            <div className="card-body p-4">
              {alert.message && (
                <div className={`alert alert-${alert.type} alert-dismissible fade show`} role="alert">
                  <i className={`bi ${alert.type === "success" ? "bi-check-circle" : "bi-exclamation-circle"} me-2`}></i>
                  {alert.message}
                </div>
              )}

              {/* Add Coupon Form Card */}
              {showAddForm && (
                <div className="card mb-4 border-primary">
                  <div className="card-header bg-light fw-bold text-primary">
                    <i className="bi bi-tag-fill me-2"></i>New Promo Code Details
                  </div>
                  <div className="card-body">
                    <form onSubmit={handleCreateCoupon}>
                      <div className="row g-3">
                        <div className="col-md-4">
                          <label className="form-label fw-bold">Promo Code</label>
                          <input
                            type="text"
                            className="form-control text-uppercase"
                            placeholder="e.g. FESTIVE20"
                            value={newCoupon.code}
                            onChange={(e) =>
                              setNewCoupon({ ...newCoupon, code: e.target.value.toUpperCase() })
                            }
                            required
                          />
                        </div>

                        <div className="col-md-3">
                          <label className="form-label fw-bold">Discount Type</label>
                          <select
                            className="form-select"
                            value={newCoupon.discountType}
                            onChange={(e) =>
                              setNewCoupon({ ...newCoupon, discountType: e.target.value })
                            }
                          >
                            <option value="percentage">Percentage (%)</option>
                            <option value="flat">Flat Amount (₹)</option>
                          </select>
                        </div>

                        <div className="col-md-2">
                          <label className="form-label fw-bold">
                            {newCoupon.discountType === "percentage" ? "Discount %" : "Amount (₹)"}
                          </label>
                          <input
                            type="number"
                            min="1"
                            max={newCoupon.discountType === "percentage" ? "100" : undefined}
                            className="form-control"
                            placeholder={newCoupon.discountType === "percentage" ? "15" : "200"}
                            value={newCoupon.discountValue}
                            onChange={(e) =>
                              setNewCoupon({ ...newCoupon, discountValue: e.target.value })
                            }
                            required
                          />
                        </div>

                        <div className="col-md-3">
                          <label className="form-label fw-bold">Min Order (₹)</label>
                          <input
                            type="number"
                            min="0"
                            className="form-control"
                            placeholder="e.g. 500 (optional)"
                            value={newCoupon.minOrderAmount}
                            onChange={(e) =>
                              setNewCoupon({ ...newCoupon, minOrderAmount: e.target.value })
                            }
                          />
                        </div>
                      </div>

                      <div className="mt-3 d-flex justify-content-end gap-2">
                        <button
                          type="button"
                          className="btn btn-outline-secondary"
                          onClick={() => setShowAddForm(false)}
                        >
                          Cancel
                        </button>
                        <button type="submit" className="btn btn-primary px-4 fw-semibold">
                          <i className="bi bi-save me-1"></i>Save Coupon
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* Coupons List Table */}
              <div className="table-responsive">
                <table className="table table-hover align-middle border">
                  <thead className="table-light">
                    <tr>
                      <th style={{ width: "5%" }}>#</th>
                      <th style={{ width: "20%" }}>Coupon Code</th>
                      <th style={{ width: "20%" }}>Discount</th>
                      <th style={{ width: "20%" }}>Min Order Amount</th>
                      <th style={{ width: "15%" }} className="text-center">Status</th>
                      <th style={{ width: "20%" }} className="text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="6" className="text-center py-4 text-muted">
                          <div className="spinner-border spinner-border-sm me-2" role="status"></div>
                          Loading coupons...
                        </td>
                      </tr>
                    ) : coupons.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="text-center py-4 text-muted">
                          No coupons found. Click "Create Coupon" above to add one.
                        </td>
                      </tr>
                    ) : (
                      coupons.map((coupon, idx) => (
                        <tr key={coupon.id || idx}>
                          <td className="fw-semibold text-muted">{idx + 1}</td>
                          <td>
                            <span className="badge bg-light text-primary border border-primary px-3 py-2 font-monospace fs-6">
                              <i className="bi bi-tag-fill me-1"></i>{coupon.code}
                            </span>
                          </td>
                          <td>
                            {coupon.discountPercentage && coupon.discountPercentage > 0 ? (
                              <span className="fw-bold text-success">
                                <i className="bi bi-percent me-1"></i>{coupon.discountPercentage}% Off
                              </span>
                            ) : coupon.flatDiscount && coupon.flatDiscount > 0 ? (
                              <span className="fw-bold text-primary">
                                ₹{coupon.flatDiscount} Flat Off
                              </span>
                            ) : (
                              <span className="text-muted">None</span>
                            )}
                          </td>
                          <td>
                            {coupon.minOrderAmount && coupon.minOrderAmount > 0 ? (
                              <span>₹{coupon.minOrderAmount}</span>
                            ) : (
                              <span className="text-muted small">No minimum</span>
                            )}
                          </td>
                          <td className="text-center">
                            <button
                              onClick={() => handleToggleStatus(coupon)}
                              className={`btn btn-sm ${
                                coupon.status ? "btn-success" : "btn-secondary"
                              } rounded-pill px-3 py-1`}
                              title="Click to toggle status"
                            >
                              <i
                                className={`bi ${
                                  coupon.status ? "bi-check-circle" : "bi-dash-circle"
                                } me-1`}
                              ></i>
                              {coupon.status ? "Active" : "Inactive"}
                            </button>
                          </td>
                          <td className="text-center">
                            <button
                              onClick={() => handleDelete(coupon.id, coupon.code)}
                              className="btn btn-outline-danger btn-sm"
                              title="Delete Coupon"
                            >
                              <i className="bi bi-trash"></i> Delete
                            </button>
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
  );
}
