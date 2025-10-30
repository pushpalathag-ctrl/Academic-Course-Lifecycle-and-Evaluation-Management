import React, { useEffect, useState } from "react";
import { BookOpen, User, AlertCircle, Loader2, GraduationCap, Clock, Award, ArrowRight } from "lucide-react";
import API from "../api";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      const res = await API.get("/courses/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCourses(res.data.data || []);
    } catch (err) {
      console.error("Error fetching courses:", err);
      setError(err.response?.data?.message || "Failed to load courses. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #e0f2f1 0%, #ffffff 50%, #fff3e0 100%)',
      padding: '40px 20px'
    }}>
      {/* Header Section */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto 30px',
        background: 'white',
        borderRadius: '20px',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
        border: '1px solid #f0f0f0',
        padding: '40px',
        textAlign: 'center'
      }}>
        <div style={{
          width: '100px',
          height: '100px',
          background: 'linear-gradient(135deg, #009688 0%, #00796b 100%)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 20px',
          boxShadow: '0 4px 15px rgba(0, 150, 136, 0.3)'
        }}>
          <GraduationCap size={50} color="white" />
        </div>
        <h1 style={{
          fontSize: '36px',
          fontWeight: '700',
          color: '#333',
          margin: '0 0 10px 0'
        }}>
          Explore Our Courses
        </h1>
        <p style={{
          fontSize: '16px',
          color: '#666',
          margin: '0',
          maxWidth: '600px',
          marginLeft: 'auto',
          marginRight: 'auto'
        }}>
          Discover a wide range of courses designed to enhance your skills and advance your career
        </p>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Error Message */}
        {error && (
          <div style={{
            marginBottom: '30px',
            background: 'white',
            borderRadius: '16px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
            border: '1px solid #ffcdd2',
            padding: '30px'
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
              <AlertCircle size={28} style={{ color: '#e53935', flexShrink: 0, marginTop: '2px' }} />
              <div style={{ flex: 1 }}>
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: '700',
                  color: '#e53935',
                  margin: '0 0 8px 0'
                }}>
                  Error Loading Courses
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: '#666',
                  margin: '0 0 15px 0'
                }}>
                  {error}
                </p>
                <button
                  onClick={fetchCourses}
                  style={{
                    background: 'linear-gradient(135deg, #e53935 0%, #d32f2f 100%)',
                    border: 'none',
                    color: 'white',
                    fontWeight: '600',
                    padding: '10px 24px',
                    borderRadius: '10px',
                    boxShadow: '0 4px 15px rgba(229, 57, 53, 0.3)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 6px 20px rgba(229, 57, 53, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 15px rgba(229, 57, 53, 0.3)';
                  }}
                >
                  Try Again
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '80px 20px',
            background: 'white',
            borderRadius: '20px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)'
          }}>
            <Loader2 size={56} style={{ color: '#009688', marginBottom: '16px' }} className="animate-spin" />
            <p style={{ fontSize: '18px', color: '#666' }}>Loading courses...</p>
          </div>
        ) : courses.length === 0 && !error ? (
          /* Empty State */
          <div style={{
            textAlign: 'center',
            padding: '80px 20px',
            background: 'white',
            borderRadius: '20px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)'
          }}>
            <BookOpen size={64} style={{ color: '#ccc', margin: '0 auto 16px' }} />
            <h3 style={{
              fontSize: '24px',
              fontWeight: '700',
              color: '#666',
              margin: '0 0 8px 0'
            }}>
              No Courses Available
            </h3>
            <p style={{ fontSize: '16px', color: '#999', margin: 0 }}>
              Check back soon for new courses!
            </p>
          </div>
        ) : (
          /* Courses Grid */
          <div>
            <div style={{
              marginBottom: '30px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <h2 style={{
                fontSize: '24px',
                fontWeight: '700',
                color: '#333',
                margin: 0
              }}>
                Available Courses ({courses.length})
              </h2>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '20px'
            }}>
              {courses.map((course, index) => {
                const colors = [
                  { bg: 'linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%)', text: '#00796b', accent: '#009688' },
                  { bg: 'linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%)', text: '#f57c00', accent: '#ff6f00' },
                  { bg: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)', text: '#0277bd', accent: '#0288d1' },
                  { bg: 'linear-gradient(135deg, #f3e5f5 0%, #e1bee7 100%)', text: '#7b1fa2', accent: '#9c27b0' }
                ];
                const colorScheme = colors[index % colors.length];

                return (
                  <div
                    key={course.id}
                    style={{
                      background: 'white',
                      borderRadius: '16px',
                      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                      border: '1px solid #f0f0f0',
                      padding: '30px',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.12)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
                    }}
                  >
                    {/* Card Icon */}
                    <div style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '14px',
                      background: colorScheme.bg,
                      color: colorScheme.text,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '20px'
                    }}>
                      <BookOpen size={30} />
                    </div>

                    {/* Card Title */}
                    <h3 style={{
                      fontSize: '20px',
                      fontWeight: '700',
                      color: '#333',
                      margin: '0 0 8px 0',
                      lineHeight: '1.3'
                    }}>
                      {course.title}
                    </h3>

                    {/* Card Description */}
                    <p style={{
                      fontSize: '14px',
                      color: '#666',
                      margin: '0 0 20px 0',
                      lineHeight: '1.5',
                      flexGrow: 1
                    }}>
                      {course.description || "Enhance your skills with this comprehensive course."}
                    </p>

                    {/* Course Info */}
                    <div style={{ marginBottom: '20px' }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontSize: '13px',
                        color: '#666',
                        marginBottom: '8px'
                      }}>
                        <User size={16} style={{ color: colorScheme.accent }} />
                        <span style={{ fontWeight: '600' }}>Instructor:</span>
                        <span>{course.instructor_id || "N/A"}</span>
                      </div>
                      
                      {course.duration && (
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '13px',
                          color: '#666',
                          marginBottom: '8px'
                        }}>
                          <Clock size={16} style={{ color: colorScheme.accent }} />
                          <span style={{ fontWeight: '600' }}>Duration:</span>
                          <span>{course.duration}</span>
                        </div>
                      )}

                      {course.level && (
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '13px',
                          color: '#666'
                        }}>
                          <Award size={16} style={{ color: colorScheme.accent }} />
                          <span style={{ fontWeight: '600' }}>Level:</span>
                          <span>{course.level}</span>
                        </div>
                      )}
                    </div>

                    {/* Arrow */}
                    <div style={{
                      display: 'flex',
                      justifyContent: 'flex-end',
                      alignItems: 'center',
                      marginTop: 'auto'
                    }}>
                      <ArrowRight size={20} style={{ color: colorScheme.accent }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Stats Footer */}
      {!loading && courses.length > 0 && (
        <div style={{
          background: 'linear-gradient(135deg, #009688 0%, #00796b 100%)',
          borderRadius: '20px',
          padding: '40px 20px',
          marginTop: '40px',
          maxWidth: '1200px',
          margin: '40px auto 0',
          boxShadow: '0 10px 40px rgba(0, 150, 136, 0.3)'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '30px',
            textAlign: 'center',
            color: 'white'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <BookOpen size={40} style={{ marginBottom: '12px' }} />
              <h3 style={{
                fontSize: '32px',
                fontWeight: '700',
                margin: '0 0 8px 0'
              }}>
                {courses.length}+
              </h3>
              <p style={{
                fontSize: '16px',
                margin: 0,
                opacity: 0.9
              }}>
                Courses Available
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <GraduationCap size={40} style={{ marginBottom: '12px' }} />
              <h3 style={{
                fontSize: '32px',
                fontWeight: '700',
                margin: '0 0 8px 0'
              }}>
                Expert
              </h3>
              <p style={{
                fontSize: '16px',
                margin: 0,
                opacity: 0.9
              }}>
                Instructors
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Award size={40} style={{ marginBottom: '12px' }} />
              <h3 style={{
                fontSize: '32px',
                fontWeight: '700',
                margin: '0 0 8px 0'
              }}>
                Certified
              </h3>
              <p style={{
                fontSize: '16px',
                margin: 0,
                opacity: 0.9
              }}>
                Learning Paths
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}