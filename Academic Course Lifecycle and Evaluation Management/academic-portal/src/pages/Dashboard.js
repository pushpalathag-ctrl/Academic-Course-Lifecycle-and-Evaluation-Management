import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <>
      <style>{`
        .dashboard-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #e0f2f1 0%, #ffffff 50%, #fff3e0 100%);
          padding: 40px 20px;
        }
        
        .dashboard-container {
          max-width: 1000px;
          margin: 0 auto;
        }
        
        .dashboard-header {
          background: white;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          border: 1px solid #f0f0f0;
          padding: 40px;
          margin-bottom: 30px;
          text-align: center;
        }
        
        .avatar-circle {
          width: 100px;
          height: 100px;
          background: linear-gradient(135deg, #009688 0%, #00796b 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          box-shadow: 0 4px 15px rgba(0, 150, 136, 0.3);
        }
        
        .avatar-circle svg {
          width: 50px;
          height: 50px;
          color: white;
        }
        
        .role-badge {
          display: inline-block;
          padding: 8px 20px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 20px;
        }
        
        .role-badge.admin {
          background: linear-gradient(135deg, #ff6f00 0%, #f57c00 100%);
          color: white;
        }
        
        .role-badge.instructor {
          background: linear-gradient(135deg, #009688 0%, #00796b 100%);
          color: white;
        }
        
        .role-badge.student {
          background: linear-gradient(135deg, #0288d1 0%, #0277bd 100%);
          color: white;
        }
        
        .btn-logout {
          background: linear-gradient(135deg, #e53935 0%, #d32f2f 100%);
          border: none;
          color: white;
          font-weight: 600;
          padding: 10px 30px;
          border-radius: 10px;
          box-shadow: 0 4px 15px rgba(229, 57, 53, 0.3);
          transition: all 0.3s ease;
        }
        
        .btn-logout:hover {
          background: linear-gradient(135deg, #d32f2f 0%, #c62828 100%);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(229, 57, 53, 0.4);
          color: white;
        }
        
        .dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
        }
        
        .dashboard-card {
          background: white;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          border: 1px solid #f0f0f0;
          padding: 30px;
          text-decoration: none;
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        
        .dashboard-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
          text-decoration: none;
        }
        
        .card-icon {
          width: 60px;
          height: 60px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
        }
        
        .card-icon svg {
          width: 30px;
          height: 30px;
        }
        
        .card-icon.teal {
          background: linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%);
          color: #00796b;
        }
        
        .card-icon.orange {
          background: linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%);
          color: #f57c00;
        }
        
        .card-icon.blue {
          background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
          color: #0277bd;
        }
        
        .card-icon.purple {
          background: linear-gradient(135deg, #f3e5f5 0%, #e1bee7 100%);
          color: #7b1fa2;
        }
        
        .card-title {
          font-size: 20px;
          font-weight: 700;
          color: #333;
          margin: 0 0 8px 0;
        }
        
        .card-description {
          font-size: 14px;
          color: #666;
          margin: 0;
          line-height: 1.5;
        }
        
        .card-arrow {
          margin-left: auto;
          margin-top: 10px;
          color: #009688;
          width: 20px;
          height: 20px;
        }
        
        @media (max-width: 768px) {
          .dashboard-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="dashboard-page">
        <div className="dashboard-container">
          {/* Header Card */}
          <div className="dashboard-header">
            <div className="avatar-circle">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            
            <h2 className="mb-3 fw-bold">Welcome back, {user.name}!</h2>
            
            <span className={`role-badge ${user.role}`}>
              {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
            </span>
            
            <div className="mt-3">
              <button className="btn btn-logout" onClick={handleLogout}>
                <svg style={{ width: '18px', height: '18px', display: 'inline-block', marginRight: '8px', verticalAlign: 'middle' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </button>
            </div>
          </div>

          {/* Dashboard Grid */}
          <div className="dashboard-grid">
            {/* Courses Card */}
            <Link to="/courses" className="dashboard-card">
              <div className="card-icon teal">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="card-title">Courses</h3>
              <p className="card-description">Browse and manage your enrolled courses</p>
              <svg className="card-arrow" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>

            {/* Assignments Card */}
            <Link to="/assignments" className="dashboard-card">
              <div className="card-icon orange">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              </div>
              <h3 className="card-title">Assignments</h3>
              <p className="card-description">View and submit your assignments</p>
              <svg className="card-arrow" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>

            {/* Grades Card */}
            <Link to="/grades" className="dashboard-card">
              <div className="card-icon blue">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="card-title">Grades</h3>
              <p className="card-description">Check your academic performance</p>
              <svg className="card-arrow" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>

            {/* Admin Panel Card (conditional) */}
            {user.role === "admin" && (
              <Link to="/admin" className="dashboard-card">
                <div className="card-icon purple">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="card-title">Admin Panel</h3>
                <p className="card-description">Manage system and users</p>
                <svg className="card-arrow" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
}