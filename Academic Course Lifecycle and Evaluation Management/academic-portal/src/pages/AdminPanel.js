import React, { useEffect, useState } from "react";
import API from "../api";

export default function AdminPanel() {
  const [courses, setCourses] = useState([]);
  const [courseForm, setCourseForm] = useState({
    id: null,
    code: "",
    title: "",
    description: "",
  });

  const [assignments, setAssignments] = useState([]);
  const [assignmentForm, setAssignmentForm] = useState({
    id: null,
    title: "",
    description: "",
    course_id: "",
    due_date: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("courses");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [courseRes, assignRes] = await Promise.all([
          API.get("/courses/"),
          API.get("/assignments/all"),
        ]);
        setCourses(courseRes.data?.data || []);
        setAssignments(assignRes.data?.data || []);
      } catch (err) {
        console.error("Error loading data:", err);
        setError("Failed to load courses or assignments. Check backend logs.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleCourseChange = (e) => {
    const { name, value } = e.target;
    setCourseForm({ ...courseForm, [name]: value });
  };

  const handleCourseSubmit = async (e) => {
    e.preventDefault();
    if (!courseForm.code || !courseForm.title) {
      alert("Code and Title are required.");
      return;
    }
    try {
      if (courseForm.id) {
        await API.put(`/courses/${courseForm.id}`, courseForm);
        alert("Course updated successfully!");
      } else {
        await API.post("/courses/", courseForm);
        alert("Course created successfully!");
      }
      setCourseForm({ id: null, code: "", title: "", description: "" });
      const res = await API.get("/courses/");
      setCourses(res.data.data || []);
    } catch (err) {
      console.error("Course save error:", err);
      alert("Failed to save course.");
    }
  };

  const handleCourseEdit = (course) => {
    setCourseForm(course);
  };

  const handleCourseDelete = async (id) => {
    if (!window.confirm("Delete this course?")) return;
    try {
      await API.delete(`/courses/${id}`);
      setCourses(courses.filter((c) => c.id !== id));
      alert("Course deleted.");
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete course. Check backend permissions.");
    }
  };

  const handleAssignmentChange = (e) => {
    const { name, value } = e.target;
    setAssignmentForm({ ...assignmentForm, [name]: value });
  };

  const handleAssignmentSubmit = async (e) => {
    e.preventDefault();
    if (!assignmentForm.title || !assignmentForm.course_id) {
      alert("Title and Course are required.");
      return;
    }

    try {
      if (assignmentForm.id) {
        await API.put(`/assignments/${assignmentForm.id}`, {
          title: assignmentForm.title,
          description: assignmentForm.description,
          due_date: assignmentForm.due_date,
        });
        alert("Assignment updated successfully!");
      } else {
        await API.post("/assignments/", {
          title: assignmentForm.title,
          description: assignmentForm.description,
          course_id: assignmentForm.course_id,
          due_date: assignmentForm.due_date,
        });
        alert("Assignment created successfully!");
      }

      setAssignmentForm({
        id: null,
        title: "",
        description: "",
        course_id: "",
        due_date: "",
      });

      const res = await API.get("/assignments/all");
      setAssignments(res.data.data || []);
    } catch (err) {
      console.error("Assignment save error:", err);
      alert("Failed to save assignment.");
    }
  };

  const handleAssignmentEdit = (assignment) => {
    setAssignmentForm({
      id: assignment.id,
      title: assignment.title,
      description: assignment.description,
      course_id: assignment.course_id,
      due_date: assignment.due_date ? assignment.due_date.split("T")[0] : "",
    });
  };

  const handleAssignmentDelete = async (id) => {
    if (!window.confirm("Delete this assignment?")) return;
    try {
      await API.delete(`/assignments/${id}`);
      setAssignments(assignments.filter((a) => a.id !== id));
      alert("Assignment deleted.");
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete assignment.");
    }
  };

  return (
    <>
      <style>{`
        .admin-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #f3e5f5 0%, #ffffff 50%, #e3f2fd 100%);
          padding: 40px 20px;
        }
        
        .admin-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .admin-header {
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
          background: linear-gradient(135deg, #7b1fa2 0%, #6a1b9a 100%);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          box-shadow: 0 4px 15px rgba(123, 31, 162, 0.3);
        }
        
        .header-icon svg {
          width: 40px;
          height: 40px;
          color: white;
        }
        
        .tab-navigation {
          display: flex;
          gap: 10px;
          margin-bottom: 30px;
          background: white;
          padding: 10px;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }
        
        .tab-btn {
          flex: 1;
          padding: 14px 24px;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          font-size: 15px;
          background: transparent;
          color: #666;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .tab-btn:hover {
          background: #f5f5f5;
          color: #333;
        }
        
        .tab-btn.active {
          background: linear-gradient(135deg, #7b1fa2 0%, #6a1b9a 100%);
          color: white;
          box-shadow: 0 4px 15px rgba(123, 31, 162, 0.3);
        }
        
        .admin-card {
          background: white;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          border: 1px solid #f0f0f0;
          padding: 30px;
          margin-bottom: 30px;
        }
        
        .card-title {
          font-size: 20px;
          font-weight: 700;
          color: #333;
          margin-bottom: 24px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .card-title svg {
          width: 24px;
          height: 24px;
          color: #7b1fa2;
        }
        
        .form-label {
          font-weight: 600;
          color: #333;
          margin-bottom: 8px;
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .form-control, .form-select {
          border: 2px solid #e0e0e0;
          border-radius: 10px;
          padding: 12px 16px;
          font-size: 15px;
          transition: all 0.3s ease;
          background: #fafafa;
        }
        
        .form-control:focus, .form-select:focus {
          border-color: #7b1fa2;
          box-shadow: 0 0 0 4px rgba(123, 31, 162, 0.1);
          background: white;
          outline: none;
        }
        
        textarea.form-control {
          min-height: 100px;
          resize: vertical;
        }
        
        .btn-primary-custom {
          background: linear-gradient(135deg, #7b1fa2 0%, #6a1b9a 100%);
          border: none;
          color: white;
          font-weight: 600;
          padding: 12px 32px;
          border-radius: 10px;
          box-shadow: 0 4px 15px rgba(123, 31, 162, 0.3);
          transition: all 0.3s ease;
        }
        
        .btn-primary-custom:hover {
          background: linear-gradient(135deg, #6a1b9a 0%, #4a148c 100%);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(123, 31, 162, 0.4);
        }
        
        .btn-secondary-custom {
          background: #f5f5f5;
          border: 2px solid #e0e0e0;
          color: #666;
          font-weight: 600;
          padding: 12px 32px;
          border-radius: 10px;
          transition: all 0.3s ease;
        }
        
        .btn-secondary-custom:hover {
          background: #e0e0e0;
          border-color: #d0d0d0;
          color: #333;
        }
        
        .data-table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0 8px;
        }
        
        .data-table thead th {
          background: #f8f9fa;
          padding: 14px 16px;
          font-weight: 600;
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: #666;
          border: none;
        }
        
        .data-table thead th:first-child {
          border-radius: 10px 0 0 10px;
        }
        
        .data-table thead th:last-child {
          border-radius: 0 10px 10px 0;
        }
        
        .data-table tbody tr {
          background: #fafafa;
          transition: all 0.3s ease;
        }
        
        .data-table tbody tr:hover {
          background: #f0f0f0;
          transform: translateX(4px);
        }
        
        .data-table tbody td {
          padding: 16px;
          border: none;
          color: #333;
        }
        
        .data-table tbody td:first-child {
          border-radius: 10px 0 0 10px;
          font-weight: 600;
          color: #7b1fa2;
        }
        
        .data-table tbody td:last-child {
          border-radius: 0 10px 10px 0;
        }
        
        .btn-action {
          padding: 6px 16px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .btn-edit {
          background: linear-gradient(135deg, #0288d1 0%, #0277bd 100%);
          color: white;
          margin-right: 8px;
        }
        
        .btn-edit:hover {
          background: linear-gradient(135deg, #0277bd 0%, #01579b 100%);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(2, 136, 209, 0.3);
        }
        
        .btn-delete {
          background: linear-gradient(135deg, #e53935 0%, #d32f2f 100%);
          color: white;
        }
        
        .btn-delete:hover {
          background: linear-gradient(135deg, #d32f2f 0%, #c62828 100%);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(229, 57, 53, 0.3);
        }
        
        .empty-state {
          text-align: center;
          padding: 60px 20px;
          color: #999;
        }
        
        .empty-state svg {
          width: 64px;
          height: 64px;
          margin-bottom: 16px;
          opacity: 0.3;
        }
        
        .alert-custom {
          border-radius: 12px;
          border: none;
          padding: 16px 20px;
          margin-bottom: 24px;
          background: linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%);
          color: #c62828;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        }
        
        .loading-spinner {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
        }
        
        .spinner {
          width: 40px;
          height: 40px;
          border: 4px solid #f3e5f5;
          border-top-color: #7b1fa2;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        
        @media (max-width: 768px) {
          .tab-navigation {
            flex-direction: column;
          }
          
          .data-table {
            font-size: 14px;
          }
          
          .data-table tbody td,
          .data-table thead th {
            padding: 10px;
          }
        }
      `}</style>

      <div className="admin-page">
        <div className="admin-container">
          {/* Header */}
          <div className="admin-header">
            <div className="header-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h2 className="mb-2 fw-bold" style={{ color: '#333' }}>Admin Control Panel</h2>
            <p className="mb-0" style={{ color: '#666', fontSize: '15px' }}>
              Manage courses and assignments
            </p>
          </div>

          {error && <div className="alert-custom">{error}</div>}

          {/* Tab Navigation */}
          <div className="tab-navigation">
            <button 
              className={`tab-btn ${activeTab === 'courses' ? 'active' : ''}`}
              onClick={() => setActiveTab('courses')}
            >
              <svg style={{ width: '18px', height: '18px', display: 'inline-block', marginRight: '8px', verticalAlign: 'middle' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              Manage Courses
            </button>
            <button 
              className={`tab-btn ${activeTab === 'assignments' ? 'active' : ''}`}
              onClick={() => setActiveTab('assignments')}
            >
              <svg style={{ width: '18px', height: '18px', display: 'inline-block', marginRight: '8px', verticalAlign: 'middle' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Manage Assignments
            </button>
          </div>

          {loading ? (
            <div className="loading-spinner">
              <div className="spinner"></div>
            </div>
          ) : (
            <>
              {/* COURSES TAB */}
              {activeTab === 'courses' && (
                <>
                  {/* Course Form */}
                  <div className="admin-card">
                    <h3 className="card-title">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      {courseForm.id ? "Edit Course" : "Add New Course"}
                    </h3>
                    <form onSubmit={handleCourseSubmit}>
                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <label className="form-label">Course Code</label>
                          <input
                            type="text"
                            className="form-control"
                            name="code"
                            value={courseForm.code}
                            onChange={handleCourseChange}
                            placeholder="e.g. CS101"
                          />
                        </div>
                        <div className="col-md-6 mb-3">
                          <label className="form-label">Course Title</label>
                          <input
                            type="text"
                            className="form-control"
                            name="title"
                            value={courseForm.title}
                            onChange={handleCourseChange}
                            placeholder="e.g. Introduction to Programming"
                          />
                        </div>
                      </div>
                      <div className="mb-4">
                        <label className="form-label">Description</label>
                        <textarea
                          className="form-control"
                          name="description"
                          value={courseForm.description}
                          onChange={handleCourseChange}
                          placeholder="Brief description of the course..."
                        />
                      </div>
                      <div className="d-flex gap-2">
                        <button className="btn-primary-custom" type="submit">
                          {courseForm.id ? "Update Course" : "Create Course"}
                        </button>
                        {courseForm.id && (
                          <button
                            type="button"
                            className="btn-secondary-custom"
                            onClick={() => setCourseForm({ id: null, code: "", title: "", description: "" })}
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </form>
                  </div>

                  {/* Course List */}
                  <div className="admin-card">
                    <h3 className="card-title">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                      </svg>
                      All Courses
                    </h3>
                    {courses.length > 0 ? (
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>Code</th>
                            <th>Title</th>
                            <th>Description</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {courses.map((c) => (
                            <tr key={c.id}>
                              <td>{c.id}</td>
                              <td>{c.code}</td>
                              <td>{c.title}</td>
                              <td>{c.description || "—"}</td>
                              <td>
                                <button className="btn-action btn-edit" onClick={() => handleCourseEdit(c)}>
                                  Edit
                                </button>
                                <button className="btn-action btn-delete" onClick={() => handleCourseDelete(c.id)}>
                                  Delete
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <div className="empty-state">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                        <p>No courses found. Create your first course above!</p>
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* ASSIGNMENTS TAB */}
              {activeTab === 'assignments' && (
                <>
                  {/* Assignment Form */}
                  <div className="admin-card">
                    <h3 className="card-title">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      {assignmentForm.id ? "Edit Assignment" : "Add New Assignment"}
                    </h3>
                    <form onSubmit={handleAssignmentSubmit}>
                      <div className="row">
                        <div className="col-md-8 mb-3">
                          <label className="form-label">Assignment Title</label>
                          <input
                            type="text"
                            className="form-control"
                            name="title"
                            value={assignmentForm.title}
                            onChange={handleAssignmentChange}
                            placeholder="e.g. Project 1: Web Development"
                          />
                        </div>
                        <div className="col-md-4 mb-3">
                          <label className="form-label">Due Date</label>
                          <input
                            type="date"
                            className="form-control"
                            name="due_date"
                            value={assignmentForm.due_date}
                            onChange={handleAssignmentChange}
                          />
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Description</label>
                        <textarea
                          className="form-control"
                          name="description"
                          value={assignmentForm.description}
                          onChange={handleAssignmentChange}
                          placeholder="Assignment instructions and requirements..."
                        />
                      </div>
                      <div className="mb-4">
                        <label className="form-label">Select Course</label>
                        <select
                          className="form-select"
                          name="course_id"
                          value={assignmentForm.course_id}
                          onChange={handleAssignmentChange}
                        >
                          <option value="">Choose a course...</option>
                          {courses.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.code} - {c.title}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="d-flex gap-2">
                        <button className="btn-primary-custom" type="submit">
                          {assignmentForm.id ? "Update Assignment" : "Create Assignment"}
                        </button>
                        {assignmentForm.id && (
                          <button
                            type="button"
                            className="btn-secondary-custom"
                            onClick={() => setAssignmentForm({ id: null, title: "", description: "", course_id: "", due_date: "" })}
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </form>
                  </div>

                  {/* Assignment List */}
                  <div className="admin-card">
                    <h3 className="card-title">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                      </svg>
                      All Assignments
                    </h3>
                    {assignments.length > 0 ? (
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Course</th>
                            <th>Due Date</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {assignments.map((a) => (
                            <tr key={a.id}>
                              <td>{a.id}</td>
                              <td>{a.title}</td>
                              <td>{courses.find((c) => c.id === a.course_id)?.title || a.course_id}</td>
                              <td>{a.due_date ? a.due_date.split("T")[0] : "—"}</td>
                              <td>
                                <button className="btn-action btn-edit" onClick={() => handleAssignmentEdit(a)}>
                                  Edit
                                </button>
                                <button className="btn-action btn-delete" onClick={() => handleAssignmentDelete(a.id)}>
                                  Delete
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <div className="empty-state">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        <p>No assignments found. Create your first assignment above!</p>
                      </div>
                    )}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}