import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <style>{`
        .modern-navbar {
          background: white;
          box-shadow: 0 2px 20px rgba(0, 0, 0, 0.08);
          padding: 16px 0;
          position: sticky;
          top: 0;
          z-index: 1000;
          border-bottom: 1px solid #f0f0f0;
        }
        
        .navbar-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        
        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          font-weight: 700;
          font-size: 20px;
          background: linear-gradient(135deg, #009688 0%, #00796b 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .brand-icon {
          width: 36px;
          height: 36px;
          background: linear-gradient(135deg, #009688 0%, #00796b 100%);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(0, 150, 136, 0.2);
        }
        
        .brand-icon svg {
          width: 20px;
          height: 20px;
          color: white;
        }
        
        .navbar-menu {
          display: flex;
          align-items: center;
          gap: 8px;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        
        .nav-link {
          text-decoration: none;
          color: #666;
          font-weight: 600;
          font-size: 14px;
          padding: 10px 20px;
          border-radius: 10px;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .nav-link:hover {
          background: #f5f5f5;
          color: #009688;
        }
        
        .nav-link.active {
          background: linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%);
          color: #00796b;
        }
        
        .nav-link svg {
          width: 16px;
          height: 16px;
        }
        
        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        
        .user-info {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 16px;
          background: #f8f9fa;
          border-radius: 12px;
        }
        
        .user-avatar {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, #009688 0%, #00796b 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          color: white;
          font-size: 14px;
        }
        
        .user-name {
          font-weight: 600;
          color: #333;
          font-size: 14px;
        }
        
        .user-role {
          font-size: 11px;
          color: #999;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .btn-logout {
          background: linear-gradient(135deg, #e53935 0%, #d32f2f 100%);
          border: none;
          color: white;
          font-weight: 600;
          padding: 10px 24px;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(229, 57, 53, 0.2);
          font-size: 14px;
        }
        
        .btn-logout:hover {
          background: linear-gradient(135deg, #d32f2f 0%, #c62828 100%);
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(229, 57, 53, 0.3);
        }
        
        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px;
        }
        
        .mobile-toggle svg {
          width: 24px;
          height: 24px;
          color: #333;
        }
        
        @media (max-width: 992px) {
          .navbar-menu {
            position: fixed;
            top: 68px;
            left: 0;
            right: 0;
            background: white;
            flex-direction: column;
            padding: 20px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
            transform: translateY(-120%);
            transition: transform 0.3s ease;
            gap: 4px;
          }
          
          .navbar-menu.open {
            transform: translateY(0);
          }
          
          .nav-link {
            width: 100%;
            justify-content: flex-start;
          }
          
          .mobile-toggle {
            display: block;
          }
          
          .navbar-actions {
            gap: 12px;
          }
          
          .user-info {
            padding: 6px 12px;
          }
          
          .user-details {
            display: none;
          }
          
          .btn-logout {
            padding: 8px 16px;
            font-size: 13px;
          }
        }
        
        @media (max-width: 576px) {
          .user-name {
            display: none;
          }
        }
      `}</style>

      <nav className="modern-navbar">
        <div className="navbar-container">
          {/* Brand */}
          <Link className="navbar-brand" to="/">
            <div className="brand-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
              </svg>
            </div>
            Academic Portal
          </Link>

          {/* Mobile Toggle */}
          <button 
            className="mobile-toggle" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Navigation Menu */}
          <ul className={`navbar-menu ${isMenuOpen ? 'open' : ''}`}>
            <li>
              <Link 
                className={`nav-link ${isActive('/courses') ? 'active' : ''}`} 
                to="/courses"
                onClick={() => setIsMenuOpen(false)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                Courses
              </Link>
            </li>
            <li>
              <Link 
                className={`nav-link ${isActive('/assignments') ? 'active' : ''}`} 
                to="/assignments"
                onClick={() => setIsMenuOpen(false)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
                Assignments
              </Link>
            </li>
            <li>
              <Link 
                className={`nav-link ${isActive('/submissions') ? 'active' : ''}`} 
                to="/submissions"
                onClick={() => setIsMenuOpen(false)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Submissions
              </Link>
            </li>
            <li>
              <Link 
                className={`nav-link ${isActive('/grades') ? 'active' : ''}`} 
                to="/grades"
                onClick={() => setIsMenuOpen(false)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Grades
              </Link>
            </li>
            {user?.role === "admin" && (
              <li>
                <Link 
                  className={`nav-link ${isActive('/admin') ? 'active' : ''}`} 
                  to="/admin"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Admin Panel
                </Link>
              </li>
            )}
          </ul>

          {/* User Actions */}
          <div className="navbar-actions">
            {user && (
              <div className="user-info">
                <div className="user-avatar">
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <div className="user-details">
                  <div className="user-name">{user.name}</div>
                  <div className="user-role">{user.role}</div>
                </div>
              </div>
            )}
            <button onClick={handleLogout} className="btn-logout">
              <svg style={{ width: '16px', height: '16px', display: 'inline-block', marginRight: '6px', verticalAlign: 'middle' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}