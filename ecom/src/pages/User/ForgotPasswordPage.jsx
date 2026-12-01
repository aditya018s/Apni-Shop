import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState(1); // 1: Request OTP, 2: Enter OTP & New Password
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [debugOtp, setDebugOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [resetCompleted, setResetCompleted] = useState(false);

  const navigate = useNavigate();

  async function handleRequestOtp(e) {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMessage("Please enter your registered email address.");
      return;
    }

    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_APP_BACKEND_SERVER}/auth/forgot-password`,
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ email: email.trim() }),
        }
      );
      const resData = await response.json();

      if (resData.result === 1) {
        setSuccessMessage(resData.msg || "OTP has been sent to your email!");
        if (resData.debugOtp) {
          setDebugOtp(resData.debugOtp);
        }
        setStep(2);
      } else {
        setErrorMessage(resData.msg || "No account found with this email.");
      }
    } catch (err) {
      console.error("Forgot password error:", err);
      setErrorMessage("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleResetPassword(e) {
    e.preventDefault();
    if (!otp.trim()) {
      setErrorMessage("Please enter the 6-digit OTP.");
      return;
    }
    if (newPassword.length < 6) {
      setErrorMessage("New password must be at least 6 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    setLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_APP_BACKEND_SERVER}/auth/reset-password`,
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            email: email.trim(),
            otp: otp.trim(),
            newPassword: newPassword,
          }),
        }
      );
      const resData = await response.json();

      if (resData.result === 1) {
        setResetCompleted(true);
        setSuccessMessage(resData.msg || "Password reset successfully!");
        setTimeout(() => {
          navigate("/login");
        }, 3000);
      } else {
        setErrorMessage(resData.msg || "Failed to reset password. Please check your OTP.");
      }
    } catch (err) {
      console.error("Reset password error:", err);
      setErrorMessage("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-fluid my-5">
      <div className="row">
        <div className="col-lg-5 col-md-7 col-sm-10 m-auto">
          <div className="card shadow-sm border-0">
            <h5 className="bg-primary text-center text-light p-3 rounded-top mb-0">
              <i className="bi bi-shield-lock me-2"></i>Reset Your Password
            </h5>
            <div className="card-body p-4">
              {/* Stepper Header */}
              <div className="d-flex justify-content-center align-items-center mb-4">
                <span
                  className={`badge rounded-pill ${
                    step === 1 ? "bg-primary" : "bg-success"
                  } px-3 py-2 me-2`}
                >
                  1. Request OTP
                </span>
                <i className="bi bi-arrow-right text-muted me-2"></i>
                <span
                  className={`badge rounded-pill ${
                    step === 2 ? "bg-primary" : "bg-light text-muted border"
                  } px-3 py-2`}
                >
                  2. Set New Password
                </span>
              </div>

              {errorMessage && (
                <div className="alert alert-danger py-2" role="alert">
                  <i className="bi bi-exclamation-triangle-fill me-2"></i>
                  {errorMessage}
                </div>
              )}

              {successMessage && (
                <div className="alert alert-success py-2" role="alert">
                  <i className="bi bi-check-circle-fill me-2"></i>
                  {successMessage}
                </div>
              )}

              {debugOtp && step === 2 && !resetCompleted && (
                <div className="alert alert-info py-2" role="alert">
                  <i className="bi bi-info-circle-fill me-2"></i>
                  <strong>Demo / Local Test OTP:</strong>{" "}
                  <code className="fs-6 fw-bold">{debugOtp}</code>
                </div>
              )}

              {resetCompleted ? (
                <div className="text-center py-4">
                  <i className="bi bi-check-circle-fill text-success" style={{ fontSize: "3rem" }}></i>
                  <h5 className="mt-3 text-success fw-bold">Password Reset Successful!</h5>
                  <p className="text-muted">
                    Redirecting to login page in a few seconds...
                  </p>
                  <Link to="/login" className="btn btn-primary px-4 py-2 mt-2">
                    <i className="bi bi-box-arrow-in-right me-2"></i>Go to Login Now
                  </Link>
                </div>
              ) : step === 1 ? (
                /* Step 1: Enter email */
                <form onSubmit={handleRequestOtp}>
                  <p className="text-muted small mb-3">
                    Enter the email address associated with your account, and we will send you a 6-digit OTP code to reset your password.
                  </p>
                  <div className="mb-3">
                    <label className="form-label fw-bold">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="form-control border-primary"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <button
                      type="submit"
                      className="btn btn-primary w-100 py-2 fw-semibold"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-2"
                            role="status"
                            aria-hidden="true"
                          ></span>
                          Sending OTP...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-envelope-check me-2"></i>Send Reset OTP
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                /* Step 2: Enter OTP & New Password */
                <form onSubmit={handleResetPassword}>
                  <p className="text-muted small mb-3">
                    We sent a 6-digit code to <strong>{email}</strong>. Enter it below along with your new password.
                  </p>
                  <div className="mb-3">
                    <label className="form-label fw-bold">6-Digit OTP</label>
                    <input
                      type="text"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="Enter 6-digit OTP"
                      className="form-control border-primary text-center fw-bold fs-5 letter-spacing"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-bold">New Password</label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="form-control border-primary"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-bold">Confirm New Password</label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter new password"
                      className="form-control border-primary"
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <button
                      type="submit"
                      className="btn btn-primary w-100 py-2 fw-semibold"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-2"
                            role="status"
                            aria-hidden="true"
                          ></span>
                          Updating Password...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-check2-circle me-2"></i>Reset Password
                        </>
                      )}
                    </button>
                  </div>
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => {
                        setStep(1);
                        setErrorMessage("");
                      }}
                      className="btn btn-link btn-sm text-muted text-decoration-none"
                    >
                      <i className="bi bi-arrow-left me-1"></i>Back to enter different email
                    </button>
                  </div>
                </form>
              )}

              <hr className="my-3" />
              <div className="d-flex justify-content-between align-items-center">
                <Link to="/login" className="text-decoration-none small text-muted">
                  <i className="bi bi-box-arrow-in-left me-1"></i>Back to Login
                </Link>
                <Link to="/signup" className="text-primary fw-bold text-decoration-none small">
                  New Customer? Sign Up
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
