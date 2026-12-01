import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function LoginPage() {
  let [data, setData] = useState({
    username: "",
    password: "",
  });
  let [errorMessage, setErrorMessage] = useState("");
  let [loading, setLoading] = useState(false);
  let [showPassword, setShowPassword] = useState(false);

  let navigate = useNavigate();

  const isAlreadyLoggedIn = localStorage.getItem("login");
  const currentUserName = localStorage.getItem("name") || "User";

  function handleLogoutCurrent() {
    localStorage.clear();
    window.location.reload();
  }

  function getInputData(e) {
    let { name, value } = e.target;
    setData({ ...data, [name]: value });
  }

  async function postData(e) {
    e.preventDefault();
    if (!data.username || !data.password) {
      setErrorMessage("Please enter both Username/Email and Password");
      return;
    }
    setLoading(true);
    setErrorMessage("");
    try {
      let response = await fetch(
        `${import.meta.env.VITE_APP_BACKEND_SERVER}/auth/login`,
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ email: data.username.trim(), password: data.password }),
        },
      );
      let resData = await response.json();
      if (resData.result === 1 && resData.token) {
        localStorage.setItem("login", "true");
        localStorage.setItem("token", resData.token);
        localStorage.setItem("userid", resData.userid);
        localStorage.setItem("name", resData.name);
        let normalizedRole = (resData.role || "user").toLowerCase();
        localStorage.setItem("role", normalizedRole);

        if (normalizedRole === "user" || normalizedRole === "buyer") {
          navigate("/profile");
        } else {
          navigate("/admin");
        }
      } else {
        setErrorMessage(resData.msg || "Invalid Username Or Password");
      }
    } catch (err) {
      console.error("Login error:", err);
      setErrorMessage("Unable to connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-fluid my-5">
      <div className="row">
        <div className="col-lg-5 col-md-7 col-sm-10 m-auto">
          {isAlreadyLoggedIn && (
            <div className="alert alert-info d-flex align-items-center justify-content-between p-3 rounded-4 shadow-sm mb-3">
              <div>
                <i className="bi bi-person-check-fill me-2 fs-5"></i>
                <span>Currently active as <strong>{currentUserName}</strong></span>
              </div>
              <button
                type="button"
                className="btn btn-outline-danger btn-sm rounded-pill px-3"
                onClick={handleLogoutCurrent}
              >
                Sign Out
              </button>
            </div>
          )}

          <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
            <h5 className="bg-primary text-center text-light p-3 mb-0 fw-bold">
              <i className="bi bi-box-arrow-in-right me-2"></i>Login to Your Account
            </h5>
            <div className="card-body p-4">
              <form onSubmit={postData}>
                {errorMessage && (
                  <div className="alert alert-danger py-2" role="alert">
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>{errorMessage}
                  </div>
                )}
                <div className="mb-3">
                  <label className="form-label fw-bold">User Name or Email</label>
                  <input
                    type="text"
                    name="username"
                    value={data.username}
                    onChange={getInputData}
                    placeholder="Enter Username or Email Address"
                    className="form-control border-primary"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Password</label>
                  <div className="input-group">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={data.password}
                      onChange={getInputData}
                      placeholder="Enter Password"
                      className="form-control border-primary"
                      required
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setShowPassword(!showPassword)}
                      title={showPassword ? "Hide password" : "Show password"}
                    >
                      <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                    </button>
                  </div>
                </div>

                <div className="mb-3">
                  <button type="submit" className="btn btn-primary w-100 py-2 rounded-pill fw-bold shadow-sm" disabled={loading}>
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Logging in...
                      </>
                    ) : "Login"}
                  </button>
                </div>
              </form>
              <div className="d-flex justify-content-between mt-3">
                <Link to="/forgot-password" className="text-muted small">
                  <i className="bi bi-question-circle me-1"></i>Forgot Password?
                </Link>
                <Link to="/signup" className="text-primary fw-bold small">
                  New Account? Sign Up
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
