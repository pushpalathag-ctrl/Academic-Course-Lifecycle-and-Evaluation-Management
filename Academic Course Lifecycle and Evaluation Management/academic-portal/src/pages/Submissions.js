import React, { useEffect, useState } from "react";
import API from "../api";

export default function Submissions() {
  const [assignments, setAssignments] = useState([]);
  const [fileUrl, setFileUrl] = useState("");
  const [assignmentId, setAssignmentId] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchAssignments = async () => {
      setLoading(true);
      setError("");

      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("Unauthorized: Please log in first.");
          return;
        }

        const res = await API.get("/assignments/course/1", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data =
          res.data.data?.assignments ||
          res.data.assignments ||
          res.data ||
          [];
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!assignmentId || !fileUrl) {
      alert("Please select an assignment and provide a file URL.");
      return;
    }

    try {
      setSubmitting(true);
      const token = localStorage.getItem("token");

      const res = await API.post(
        "/submissions/submit",
        { assignment_id: assignmentId, file_url: fileUrl },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert(res.data.message || "Submitted successfully!");
      setFileUrl("");
      setAssignmentId("");
    } catch (err) {
      console.error("Error submitting assignment:", err);
      alert("Submission failed. Please check your input or login status.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <style>{`
        .submissions-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #e0f2f1 0%, #ffffff 50%, #fff3e0 100%);
          padding: 40px 20px;
        }
        
        .submissions-container {
          max-width: 800px;
          margin: 0 auto;
        }
        
        .submissions-header {
          background: white;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          border: 1px solid #f0f0f0;
          padding: 40px;
          margin-bottom: 30px;
          text-align: center;
        }
        
        .header-icon {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #ff6f00 0%, #f57c00 100%);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          box-shadow: 0 4px 15px rgba(255, 111, 0, 0.3);
        }
        
        .header-icon svg {
          width: 40px;
          height: 40px;
          color: white;
        }
        
        .submissions-card {
          background: white;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          border: 1px solid #f0f0f0;
          padding: 40px;
        }
        
        .form-label {
          font-weight: 600;
          color: #333;
          margin-bottom: 10px;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .form-select, .form-control {
          border: 2px solid #e0e0e0;
          border-radius: 12px;
          padding: 12px 16px;
          font-size: 15px;
          transition: all 0.3s ease;
          background: #fafafa;
        }
        
        .form-select:focus, .form-control:focus {
          border-color: #009688;
          box-shadow: 0 0 0 4px rgba(0, 150, 136, 0.1);
          background: white;
          outline: none;
        }
        
        .btn-submit {
          background: linear-gradient(135deg, #009688 0%, #00796b 100%);
          border: none;
          color: white;
          font-weight: 600;
          padding: 14px 40px;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0, 150, 136, 0.3);
          transition: all 0.3s ease;
          font-size: 16px;
        }
        
        .btn-submit:hover:not(:disabled) {
          background: linear-gradient(135deg, #00796b 0%, #00695c 100%);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 150, 136, 0.4);
        }
        
        .btn-submit:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        
        .alert-custom {
          border-radius: 12px;
          border: none;
          padding: 16px 20px;
          margin-bottom: 24px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        }
        
        .alert-danger-custom {
          background: linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%);
          color: #c62828;
        }
        
        .loading-spinner {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
          color: #009688;
        }
        
        .spinner {
          width: 40px;
          height: 40px;
          border: 4px solid #e0f2f1;
          border-top-color: #009688;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        
        .input-group-icon {
          position: relative;
        }
        
        .input-group-icon svg {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          width: 20px;
          height: 20px;
          color: #009688;
          pointer-events: none;
        }
        
        .input-group-icon .form-control,
        .input-group-icon .form-select {
          padding-left: 48px;
        }
      `}</style>

      <div className="submissions-page">
        <div className="submissions-container">
          {/* Header */}
          <div className="submissions-header">
            <div className="header-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h2 className="mb-2 fw-bold" style={{ color: '#333' }}>Submit Assignment</h2>
            <p className="mb-0" style={{ color: '#666', fontSize: '15px' }}>
              Upload your completed work for review
            </p>
          </div>

          {/* Main Card */}
          <div className="submissions-card">
            {error && (
              <div className="alert-custom alert-danger-custom">
                <strong>Error:</strong> {error}
              </div>
            )}

            {loading ? (
              <div className="loading-spinner">
                <div className="spinner"></div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="form-label">Select Assignment</label>
                  <div className="input-group-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    <select
                      className="form-select"
                      value={assignmentId}
                      onChange={(e) => setAssignmentId(e.target.value)}
                    >
                      <option value="">-- Choose an assignment --</option>
                      {assignments.length > 0 ? (
                        assignments.map((a) => (
                          <option key={a.id} value={a.id}>
                            {a.title}
                          </option>
                        ))
                      ) : (
                        <option disabled>No assignments available</option>
                      )}
                    </select>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label">File URL</label>
                  <div className="input-group-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. uploads/submission1.pdf"
                      value={fileUrl}
                      onChange={(e) => setFileUrl(e.target.value)}
                    />
                  </div>
                </div>

                <div className="text-center mt-5">
                  <button
                    type="submit"
                    className="btn-submit"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Submitting...
                      </>
                    ) : (
                      <>
                        <svg style={{ width: '20px', height: '20px', display: 'inline-block', marginRight: '8px', verticalAlign: 'middle' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Submit Assignment
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}