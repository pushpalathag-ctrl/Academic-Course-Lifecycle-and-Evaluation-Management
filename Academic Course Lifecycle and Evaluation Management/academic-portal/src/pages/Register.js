import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      setError("All fields are required.");
      return;
    }

    setLoading(true);
    try {
      const res = await API.post("/auth/register", form);

      if (res.data?.status === "success") {
        const { token, user } = res.data.data;

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

        setSuccess("Registration successful! Redirecting...");
        setError("");

        setTimeout(() => {
          if (user.role === "admin") navigate("/admin");
          else navigate("/dashboard");
        }, 1000);
      } else {
        setError(res.data?.message || "Registration failed.");
      }
    } catch (err) {
      console.error("Registration error:", err);
      if (err.response?.data?.message)
        setError(err.response.data.message);
      else setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .register-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #e0f2f1 0%, #ffffff 50%, #fff3e0 100%);
          padding: 20px;
        }
        
        .register-card {
          background: white;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          border: 1px solid #f0f0f0;
          max-width: 480px;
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
        
        .form-control:focus, .form-select:focus {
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
        }
        
        .alert-danger.alert-custom {
          border: 1px solid #f8d7da;
        }
        
        .alert-success.alert-custom {
          border: 1px solid #d4edda;
        }
        
        .form-select {
          padding-left: 45px;
        }
      `}</style>

      <div className="register-page">
        <div className="register-card">
          <div className="card-body p-5">
            {/* Brand Section */}
            <div className="text-center mb-4">
              <div className="brand-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
              </div>
              <h2 className="fw-bold mb-2">Create Account</h2>
              <p className="text-muted">Join us today and get started</p>
            </div>

            {/* Alerts */}
            {error && (
              <div className="alert alert-danger alert-custom d-flex align-items-start mb-4" role="alert">
                <svg className="me-2 flex-shrink-0" style={{ width: '20px', height: '20px', marginTop: '2px' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="small">{error}</div>
              </div>
            )}

            {success && (
              <div className="alert alert-success alert-custom d-flex align-items-start mb-4" role="alert">
                <svg className="me-2 flex-shrink-0" style={{ width: '20px', height: '20px', marginTop: '2px' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="small">{success}</div>
              </div>
            )}

            {/* Register Form */}
            <form onSubmit={handleSubmit}>
              {/* Name Field */}
              <div className="mb-4">
                <label className="form-label fw-semibold">Full Name</label>
                <div className="position-relative">
                  <svg className="input-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <input
                    type="text"
                    name="name"
                    className="form-control form-control-lg input-with-icon"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="mb-4">
                <label className="form-label fw-semibold">Email Address</label>
                <div className="position-relative">
                  <svg className="input-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <input
                    type="email"
                    name="email"
                    className="form-control form-control-lg input-with-icon"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={handleChange}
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
                    name="password"
                    className="form-control form-control-lg input-with-icon"
                    placeholder="Create a password"
                    value={form.password}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* Role Field */}
              <div className="mb-4">
                <label className="form-label fw-semibold">Select Role</label>
                <div className="position-relative">
                  <svg className="input-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <select
                    name="role"
                    className="form-select form-select-lg"
                    value={form.role}
                    onChange={handleChange}
                  >
                    <option value="student">Student</option>
                    <option value="instructor">Instructor</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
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
                    Creating Account...
                  </>
                ) : (
                  <>
                    <svg style={{ width: '20px', height: '20px', display: 'inline-block', marginRight: '8px', verticalAlign: 'middle' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                    Create Account
                  </>
                )}
              </button>
            </form>

            {/* Login Link */}
            <div className="text-center mt-4">
              <p className="text-muted mb-0 small">
                Already have an account?{" "}
                <a href="#" className="link-orange" onClick={(e) => { e.preventDefault(); navigate("/login"); }}>
                  Sign in
                </a>
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center pb-4">
            <p className="text-muted small mb-0">By signing up, you agree to our Terms & Privacy Policy</p>
          </div>
        </div>
      </div>
    </>
  );
}