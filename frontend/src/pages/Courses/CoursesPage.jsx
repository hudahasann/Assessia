import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:8000";

export default function CoursesPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showModal, setShowModal] = useState(false);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ code: "", name: "", credits: "", instructor: "" });

  const menuItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Students", path: "/students" },
    { name: "Courses", path: "/courses" },
    { name: "Attendance", path: "/attendance" },
    { name: "Marks", path: "/marks" },
    { name: "Reports", path: "/reports" },
    { name: "Settings", path: "/settings" },
  ];

  const isActive = (path) => location.pathname === path;

  const fetchCourses = async () => {
    try {
      const response = await axios.get(`${API_URL}/courses`);
      setCourses(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching courses:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleAdd = async () => {
    try {
      const courseData = {
        code: formData.code,
        name: formData.name,
        credits: parseInt(formData.credits),
        instructor: formData.instructor
      };
      
      await axios.post(`${API_URL}/courses`, courseData);
      setShowModal(false);
      setFormData({ code: "", name: "", credits: "", instructor: "" });
      fetchCourses();
    } catch (error) {
      console.error("Error adding course:", error);
      alert("Error adding course");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        await axios.delete(`${API_URL}/courses/${id}`);
        fetchCourses();
      } catch (error) {
        console.error("Error deleting course:", error);
        alert("Error deleting course");
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  if (loading) {
    return (
      <div style={{ display: "flex", minHeight: "100vh", background: "#05070a", alignItems: "center", justifyContent: "center" }}>
        <div style={{ color: "#06b6d4" }}>Loading courses...</div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#05070a" }}>
      <div style={{ width: "260px", background: "#0a0c12", borderRight: "1px solid #1a1d24", padding: "24px 16px", position: "fixed", height: "100vh", overflowY: "auto" }}>
        <div style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "32px" }}>
          <span style={{ color: "white" }}>Assess</span>
          <span style={{ background: "linear-gradient(135deg, #06b6d4, #60a5fa)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>ia</span>
        </div>
        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => navigate(item.path)}
            style={{
              display: "block",
              width: "100%",
              textAlign: "left",
              padding: "10px 12px",
              marginBottom: "4px",
              borderRadius: "8px",
              background: isActive(item.path) ? "#1a1d24" : "transparent",
              border: "none",
              color: isActive(item.path) ? "white" : "#64748b",
              fontSize: "14px",
              cursor: "pointer",
            }}
          >
            {item.name}
          </button>
        ))}
        <button
          onClick={handleLogout}
          style={{
            width: "100%",
            textAlign: "left",
            padding: "10px 12px",
            marginTop: "32px",
            borderRadius: "8px",
            background: "transparent",
            border: "1px solid #ef4444",
            color: "#f87171",
            cursor: "pointer",
          }}
        >
          Sign out
        </button>
      </div>

      <div style={{ marginLeft: "260px", flex: 1, padding: "32px", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
          <div>
            <h1 style={{ fontSize: "28px", fontWeight: "600", color: "white" }}>Courses</h1>
            <p style={{ color: "#64748b", fontSize: "14px", marginTop: "4px" }}>Manage course offerings</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            style={{
              padding: "8px 20px",
              borderRadius: "8px",
              background: "white",
              border: "none",
              cursor: "pointer",
              fontWeight: "500",
            }}
          >
            + Add course
          </button>
        </div>

        <div style={{ borderRadius: "12px", background: "#0f1117", border: "1px solid #1a1d24", overflow: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #1a1d24" }}>
                <th style={{ textAlign: "left", padding: "12px 20px", fontSize: "11px", color: "#64748b" }}>Code</th>
                <th style={{ textAlign: "left", padding: "12px 20px", fontSize: "11px", color: "#64748b" }}>Course Name</th>
                <th style={{ textAlign: "left", padding: "12px 20px", fontSize: "11px", color: "#64748b" }}>Credits</th>
                <th style={{ textAlign: "left", padding: "12px 20px", fontSize: "11px", color: "#64748b" }}>Instructor</th>
                <th style={{ textAlign: "left", padding: "12px 20px", fontSize: "11px", color: "#64748b" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {courses.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ padding: "40px", textAlign: "center", color: "#64748b" }}>
                    No courses found. Click "Add course" to add one.
                  </td>
                </tr>
              ) : (
                courses.map((course) => (
                  <tr key={course.id} style={{ borderBottom: "1px solid #1a1d24" }}>
                    <td style={{ padding: "12px 20px", fontSize: "13px", color: "#e2e8f0" }}>{course.code}</td>
                    <td style={{ padding: "12px 20px", fontSize: "13px", color: "#e2e8f0" }}>{course.name}</td>
                    <td style={{ padding: "12px 20px", fontSize: "13px", color: "#60a5fa" }}>{course.credits}</td>
                    <td style={{ padding: "12px 20px", fontSize: "13px", color: "#64748b" }}>{course.instructor}</td>
                    <td style={{ padding: "12px 20px" }}>
                      <button
                        onClick={() => handleDelete(course.id)}
                        style={{
                          padding: "4px 12px",
                          borderRadius: "6px",
                          background: "#ef444410",
                          border: "1px solid #ef444430",
                          color: "#f87171",
                          cursor: "pointer",
                          fontSize: "11px",
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.7)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "#0f1117",
              padding: "28px",
              borderRadius: "16px",
              width: "450px",
              border: "1px solid #1a1d24",
            }}
          >
            <h3 style={{ color: "white", fontSize: "20px", marginBottom: "20px" }}>Add New Course</h3>
            
            <input
              placeholder="Course Code"
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "12px",
                borderRadius: "8px",
                background: "#1a1d24",
                border: "none",
                color: "white",
                fontSize: "14px",
              }}
            />
            <input
              placeholder="Course Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "12px",
                borderRadius: "8px",
                background: "#1a1d24",
                border: "none",
                color: "white",
                fontSize: "14px",
              }}
            />
            <input
              placeholder="Credits"
              type="number"
              value={formData.credits}
              onChange={(e) => setFormData({ ...formData, credits: e.target.value })}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "12px",
                borderRadius: "8px",
                background: "#1a1d24",
                border: "none",
                color: "white",
                fontSize: "14px",
              }}
            />
            <input
              placeholder="Instructor"
              value={formData.instructor}
              onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "20px",
                borderRadius: "8px",
                background: "#1a1d24",
                border: "none",
                color: "white",
                fontSize: "14px",
              }}
            />
            
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  padding: "8px 20px",
                  borderRadius: "8px",
                  background: "transparent",
                  border: "1px solid #1a1d24",
                  color: "#64748b",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleAdd}
                style={{
                  padding: "8px 20px",
                  borderRadius: "8px",
                  background: "white",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: "500",
                  fontSize: "14px",
                }}
              >
                Add Course
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}