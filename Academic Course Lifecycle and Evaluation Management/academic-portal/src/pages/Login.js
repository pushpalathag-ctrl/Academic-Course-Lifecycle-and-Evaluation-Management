import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post("http://127.0.0.1:5000/api/auth/login", {
        email,
        password,
      });

      if (res.data.status === "success") {
        const { token, user } = res.data.data;
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
        navigate("/");
      } else {
        setError(res.data.message || "Login failed");
      }
    } catch (err) {
      console.error(err);
      setError("Invalid credentials or server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #e0f2f1 0%, #ffffff 50%, #fff3e0 100%);
          padding: 20px;
        }
        
        .login-card {
          background: white;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          border: 1px solid #f0f0f0;
          max-width: 450px;
          width: 100%;
        }
        
        .brand-icon {
          width: 70px;
          height: 70px;
          background: linear-gradient(135deg, #009688 0%, #00796b 100%);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          box-shadow: 0 4px 15px rgba(0, 150, 136, 0.3);
        }
        
        .brand-icon svg {
          width: 35px;
          height: 35px;
          color: white;
        }
        
        .btn-teal {
          background: linear-gradient(135deg, #009688 0%, #00796b 100%);
          border: none;
          color: white;
          font-weight: 600;
          padding: 12px;
          border-radius: 10px;
          box-shadow: 0 4px 15px rgba(0, 150, 136, 0.3);
          transition: all 0.3s ease;
        }
        
        .btn-teal:hover:not(:disabled) {
          background: linear-gradient(135deg, #00796b 0%, #00695c 100%);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 150, 136, 0.4);
          color: white;
        }
        
        .btn-teal:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        
        .form-control:focus {
          border-color: #009688;
          box-shadow: 0 0 0 0.2rem rgba(0, 150, 136, 0.25);
        }
        
        .input-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #009688;
          width: 20px;
          height: 20px;
        }
        
        .input-with-icon {
          padding-left: 45px;
        }
        
        .text-teal {
          color: #009688;
        }
        
        .text-orange {
          color: #ff6f00;
        }
        
        .link-teal {
          color: #009688;
          text-decoration: none;
          font-weight: 600;
          transition: color 0.2s;
        }
        
        .link-teal:hover {
          color: #00796b;
          text-decoration: none;
        }
        
        .link-orange {
          color: #ff6f00;
          text-decoration: none;
          font-weight: 600;
          transition: color 0.2s;
        }
        
        .link-orange:hover {
          color: #f57c00;
          text-decoration: none;
        }
        
        .spinner-border-sm {
          width: 1.2rem;
          height: 1.2rem;
          border-width: 0.15em;
        }
        
        .alert-custom {
          border-radius: 10px;
          border: 1px solid #f8d7da;
        }
      `}</style>

      <div className="login-page">
        <div className="login-card">
          <div className="card-body p-5">
            {/* Brand Section */}
            <div className="text-center mb-4">
              <div className="brand-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                </svg>
              </div>
              <h2 className="fw-bold mb-2">Welcome Back</h2>
              <p className="text-muted">Sign in to continue to your account</p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin}>
              {/* Email Field */}
              <div className="mb-4">
                <label className="form-label fw-semibold">Email Address</label>
                <div className="position-relative">
                  <svg className="input-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <input
                    type="email"
                    className="form-control form-control-lg input-with-icon"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="mb-4">
                <label className="form-label fw-semibold">Password</label>
                <div className="position-relative">
                  <svg className="input-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <input
                    type="password"
                    className="form-control form-control-lg input-with-icon"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="alert alert-danger alert-custom d-flex align-items-start mb-4" role="alert">
                  <svg className="me-2 flex-shrink-0" style={{ width: '20px', height: '20px', marginTop: '2px' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div className="small">{error}</div>
                </div>
              )}

              {/* Forgot Password */}
              <div className="text-end mb-4">
                <a href="#" className="link-teal small" onClick={(e) => { e.preventDefault(); navigate("/forgot-password"); }}>
                  Forgot password?
                </a>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn btn-teal w-100 btn-lg"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Logging in...
                  </>
                ) : (
                  <>
                    <svg style={{ width: '20px', height: '20px', display: 'inline-block', marginRight: '8px', verticalAlign: 'middle' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                    </svg>
                    Sign In
                  </>
                )}
              </button>
            </form>

            {/* Sign Up Link */}
            <div className="text-center mt-4">
              <p className="text-muted mb-0 small">
                Don't have an account?{" "}
                <a href="#" className="link-orange" onClick={(e) => { e.preventDefault(); navigate("/register"); }}>
                  Create account
                </a>
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center pb-4">
            <p className="text-muted small mb-0">Protected by enterprise-grade security</p>
          </div>
        </div>
      </div>
    </>
  );
}