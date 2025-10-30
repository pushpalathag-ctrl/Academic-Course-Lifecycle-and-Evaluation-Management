import React, { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Assignments() {
  const [assignments, setAssignments] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("Unauthorized: Please login first.");
          setLoading(false);
          return;
        }

        const res = await API.get("/assignments/all", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = res.data.data || [];
        setAssignments(data);
      } catch (err) {
        console.error("Error fetching assignments:", err);
        setError("Failed to load assignments. Please check backend or network.");
      } finally {
        setLoading(false);
      }
    };

    fetchAssignments();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return "Not specified";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const isOverdue = (dateString) => {
    if (!dateString) return false;
    return new Date(dateString) < new Date();
  };

  return (
    <>
      <style>{`
        .assignments-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #e0f2f1 0%, #ffffff 50%, #fff3e0 100%);
          padding: 40px 20px;
        }
        
        .assignments-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .page-header {
          background: white;
          border-radius: 20px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          border: 1px solid #f0f0f0;
          padding: 30px;
          margin-bottom: 30px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        
        .header-left {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        
        .header-icon {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #ff6f00 0%, #f57c00 100%);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 15px rgba(255, 111, 0, 0.3);
        }
        
        .header-icon svg {
          width: 30px;
          height: 30px;
          color: white;
        }
        
        .btn-back {
          background: linear-gradient(135deg, #009688 0%, #00796b 100%);
          border: none;
          color: white;
          font-weight: 600;
          padding: 10px 20px;
          border-radius: 10px;
          box-shadow: 0 4px 15px rgba(0, 150, 136, 0.3);
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        
        .btn-back:hover {
          background: linear-gradient(135deg, #00796b 0%, #00695c 100%);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 150, 136, 0.4);
          color: white;
          text-decoration: none;
        }
        
        .assignments-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 24px;
        }
        
        .assignment-card {
          background: white;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          border: 1px solid #f0f0f0;
          padding: 24px;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        
        .assignment-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
        }
        
        .assignment-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #009688 0%, #00796b 100%);
        }
        
        .assignment-card.overdue::before {
          background: linear-gradient(90deg, #e53935 0%, #d32f2f 100%);
        }
        
        .assignment-title {
          font-size: 18px;
          font-weight: 700;
          color: #333;
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        .assignment-title svg {
          width: 20px;
          height: 20px;
          color: #009688;
          flex-shrink: 0;
        }
        
        .assignment-description {
          font-size: 14px;
          color: #666;
          line-height: 1.6;
          margin-bottom: 16px;
        }
        
        .assignment-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 16px;
          border-top: 1px solid #f0f0f0;
        }
        
        .due-date {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 600;
        }
        
        .due-date svg {
          width: 18px;
          height: 18px;
        }
        
        .due-date.normal {
          color: #009688;
        }
        
        .due-date.overdue {
          color: #e53935;
        }
        
        .status-badge {
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }
        
        .status-badge.pending {
          background: linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%);
          color: #f57c00;
        }
        
        .status-badge.overdue {
          background: linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%);
          color: #d32f2f;
        }
        
        .loading-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 400px;
          gap: 20px;
        }
        
        .spinner {
          width: 50px;
          height: 50px;
          border: 4px solid #e0f2f1;
          border-top-color: #009688;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        
        .empty-state {
          background: white;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          border: 1px solid #f0f0f0;
          padding: 60px 40px;
          text-align: center;
        }
        
        .empty-icon {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
        }
        
        .empty-icon svg {
          width: 40px;
          height: 40px;
          color: #009688;
        }
        
        .alert-custom {
          border-radius: 12px;
          border: 1px solid #f8d7da;
          padding: 20px;
          display: flex;
          align-items: start;
          gap: 12px;
          background: white;
        }
        
        .alert-custom svg {
          width: 24px;
          height: 24px;
          flex-shrink: 0;
          margin-top: 2px;
        }
        
        @media (max-width: 768px) {
          .page-header {
            flex-direction: column;
            gap: 20px;
            text-align: center;
          }
          
          .header-left {
            flex-direction: column;
          }
          
          .assignments-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="assignments-page">
        <div className="assignments-container">
          {/* Header */}
          <div className="page-header">
            <div className="header-left">
              <div className="header-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              </div>
              <div>
                <h2 className="mb-1 fw-bold">Assignments</h2>
                <p className="text-muted mb-0">View and manage your assignments</p>
              </div>
            </div>
            <button className="btn-back" onClick={() => navigate('/dashboard')}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ width: '20px', height: '20px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Dashboard
            </button>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="alert alert-danger alert-custom mb-4" role="alert">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <strong>Error:</strong> {error}
              </div>
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="loading-container">
              <div className="spinner"></div>
              <p className="text-muted">Loading assignments...</p>
            </div>
          )}

          {/* Assignments Grid */}
          {!loading && !error && assignments.length > 0 && (
            <div className="assignments-grid">
              {assignments.map((assignment) => (
                <div 
                  key={assignment.id} 
                  className={`assignment-card ${isOverdue(assignment.due_date) ? 'overdue' : ''}`}
                >
                  <div className="assignment-title">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    {assignment.title}
                  </div>
                  
                  <p className="assignment-description">
                    {assignment.description || "No description provided."}
                  </p>
                  
                  <div className="assignment-footer">
                    <div className={`due-date ${isOverdue(assignment.due_date) ? 'overdue' : 'normal'}`}>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {formatDate(assignment.due_date)}
                    </div>
                    
                    <span className={`status-badge ${isOverdue(assignment.due_date) ? 'overdue' : 'pending'}`}>
                      {isOverdue(assignment.due_date) ? 'Overdue' : 'Pending'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && assignments.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h4 className="fw-bold mb-2">No Assignments Yet</h4>
              <p className="text-muted mb-0">You don't have any assignments at the moment. Check back later!</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}