import React, { useEffect, useState } from "react";
import API from "../api";

export default function Grades() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [grades, setGrades] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState("");
  const [submissionId, setSubmissionId] = useState("");
  const [loading, setLoading] = useState(false);
  const [alertMsg, setAlertMsg] = useState("");
  const [alertType, setAlertType] = useState(""); // success, danger, info

  // Helper: show alert for 4 seconds
  const showAlert = (msg, type = "info") => {
    setAlertMsg(msg);
    setAlertType(type);
    setTimeout(() => {
      setAlertMsg("");
      setAlertType("");
    }, 4000);
  };

  // Fetch data based on user role
  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      try {
        setLoading(true);

        if (user.role === "student") {
          const res = await API.get(`/grades/student/${user.id}`);
          setGrades(res.data.data || []);
        } else if (user.role === "instructor" || user.role === "admin") {
          const res = await API.get("/submissions/all");
          setSubmissions(res.data.data || []);
        }
      } catch (err) {
        console.error("Error fetching grades:", err);
        showAlert("No Data Found", "danger");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  // Assign or update a grade
  const handleGradeSubmit = async (e) => {
    e.preventDefault();

    if (!submissionId || !score) {
      showAlert("Please select a submission and enter a score.", "warning");
      return;
    }

    try {
      setLoading(true);
      const res = await API.post(`/grades/${submissionId}`, {
        score,
        feedback,
      });

      if (res.data.status === "success") {
        showAlert("Grade assigned successfully!", "success");
        setSubmissionId("");
        setScore("");
        setFeedback("");
      } else {
        showAlert(res.data.message || "Error assigning grade.", "danger");
      }
    } catch (err) {
      console.error("Error assigning grade:", err);
      showAlert("No Assignment Found", "danger");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="text-center mb-4 text-success fw-bold">Grades Management</h3>

      {/* Bootstrap Alert */}
      {alertMsg && (
        <div
          className={`alert alert-${alertType} alert-dismissible fade show text-center`}
          role="alert"
        >
          {alertMsg}
          <button
            type="button"
            className="btn-close"
            onClick={() => setAlertMsg("")}
          ></button>
        </div>
      )}

      {loading && (
        <div className="alert alert-info text-center">Loading data...</div>
      )}

      {/* --- Student View --- */}
      {user?.role === "student" && (
        <div className="card shadow-sm p-3">
          <h5 className="text-primary mb-3">My Grades</h5>
          <table className="table table-hover align-middle">
            <thead className="table-success">
              <tr>
                <th>#</th>
                <th>Submission ID</th>
                <th>Score</th>
                <th>Feedback</th>
                <th>Graded At</th>
              </tr>
            </thead>
            <tbody>
              {grades.length > 0 ? (
                grades.map((g, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{g.submission_id}</td>
                    <td>{g.score ?? "Pending"}</td>
                    <td>{g.feedback || "No feedback yet"}</td>
                    <td>
                      {g.graded_at
                        ? new Date(g.graded_at).toLocaleString()
                        : "—"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-3">
                    No grades available yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* --- Instructor/Admin View --- */}
      {(user?.role === "instructor" || user?.role === "admin") && (
        <div className="card shadow-sm p-4 mt-4 col-md-6 mx-auto">
          <h5 className="text-primary mb-3">Assign / Update Grade</h5>
          <form onSubmit={handleGradeSubmit}>
            <div className="mb-3">
              <label className="form-label">Select Submission</label>
              <select
                className="form-select"
                value={submissionId}
                onChange={(e) => setSubmissionId(e.target.value)}
                required
              >
                <option value="">-- Choose Submission --</option>
                {submissions.length > 0 ? (
                  submissions.map((s) => (
                    <option key={s.id} value={s.id}>
                      Submission #{s.id} - Student {s.student_id}
                    </option>
                  ))
                ) : (
                  <option disabled>No submissions available</option>
                )}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Score</label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="100"
                className="form-control"
                placeholder="Enter score (0-100)"
                value={score}
                onChange={(e) => setScore(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Feedback</label>
              <textarea
                className="form-control"
                rows="3"
                placeholder="Enter feedback (optional)"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
              />
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="btn btn-success px-4"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit Grade"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
