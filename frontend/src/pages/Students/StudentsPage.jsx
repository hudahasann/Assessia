import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:8000";

export default function StudentsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ name: "", roll_no: "", email: "", dept: "", gpa: "" });
  const [editData, setEditData] = useState({ id: null, name: "", roll_no: "", email: "", dept: "", gpa: "" });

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

  const fetchStudents = async () => {
    try {
      const response = await axios.get(`${API_URL}/read`);
      setStudents(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching students:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleAdd = async () => {
    try {
      const studentData = {
        id: 0,
        name: formData.name,
        roll_no: formData.roll_no,
        email: formData.email,
        dept: formData.dept,
        gpa: parseFloat(formData.gpa) || 0.0
      };
      
      await axios.post(`${API_URL}/insert`, studentData);
      setShowModal(false);
      setFormData({ name: "", roll_no: "", email: "", dept: "", gpa: "" });
      fetchStudents();
    } catch (error) {
      console.error("Error adding student:", error);
      alert("Error adding student: " + (error.response?.data?.error || error.message));
    }
  };

  const handleUpdate = async () => {
    try {
      const studentData = {
        id: editData.id,
        name: editData.name,
        roll_no: editData.roll_no,
        email: editData.email,
        dept: editData.dept,
        gpa: parseFloat(editData.gpa) || 0.0
      };
      
      await axios.put(`${API_URL}/update?id=${editData.id}`, studentData);
      setShowEditModal(false);
      setEditData({ id: null, name: "", roll_no: "", email: "", dept: "", gpa: "" });
      fetchStudents();
    } catch (error) {
      console.error("Error updating student:", error);
      alert("Error updating student: " + (error.response?.data?.error || error.message));
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        await axios.delete(`${API_URL}/delete`, { params: { id } });
        fetchStudents();
      } catch (error) {
        console.error("Error deleting student:", error);
        alert("Error deleting student");
      }
    }
  };

  const handleEditClick = (student) => {
    setEditData({
      id: student.id,
      name: student.name,
      roll_no: student.roll_no,
      email: student.email,
      dept: student.dept,
      gpa: student.gpa
    });
    setShowEditModal(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  if (loading) {
    return (
      <div style={{ display: "flex", minHeight: "100vh", background: "#05070a", alignItems: "center", justifyContent: "center" }}>
        <div style={{ color: "#06b6d4" }}>Loading students...</div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#05070a" }}>
      {/* Sidebar */}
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

      {/* Main Content */}
      <div style={{ marginLeft: "260px", flex: 1, padding: "32px", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
          <div>
            <h1 style={{ fontSize: "28px", fontWeight: "600", color: "white" }}>Students</h1>
            <p style={{ color: "#64748b", fontSize: "14px", marginTop: "4px" }}>Manage student records</p>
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
            + Add student
          </button>
        </div>

        <div style={{ borderRadius: "12px", background: "#0f1117", border: "1px solid #1a1d24", overflow: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #1a1d24" }}>
                <th style={{ textAlign: "left", padding: "12px 20px", fontSize: "11px", color: "#64748b" }}>ID</th>
                <th style={{ textAlign: "left", padding: "12px 20px", fontSize: "11px", color: "#64748b" }}>Name</th>
                <th style={{ textAlign: "left", padding: "12px 20px", fontSize: "11px", color: "#64748b" }}>Roll No</th>
                <th style={{ textAlign: "left", padding: "12px 20px", fontSize: "11px", color: "#64748b" }}>Email</th>
                <th style={{ textAlign: "left", padding: "12px 20px", fontSize: "11px", color: "#64748b" }}>Department</th>
                <th style={{ textAlign: "left", padding: "12px 20px", fontSize: "11px", color: "#64748b" }}>GPA</th>
                <th style={{ textAlign: "left", padding: "12px 20px", fontSize: "11px", color: "#64748b" }}>Actions</th>
               </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ padding: "40px", textAlign: "center", color: "#64748b" }}>
                    No students found. Click "Add student" to add one.
                   </td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr key={student.id} style={{ borderBottom: "1px solid #1a1d24" }}>
                    <td style={{ padding: "12px 20px", fontSize: "13px", color: "#64748b" }}>{student.id}</td>
                    <td style={{ padding: "12px 20px", fontSize: "13px", color: "#e2e8f0" }}>{student.name}</td>
                    <td style={{ padding: "12px 20px", fontSize: "13px", color: "#64748b" }}>{student.roll_no}</td>
                    <td style={{ padding: "12px 20px", fontSize: "12px", color: "#64748b" }}>{student.email}</td>
                    <td style={{ padding: "12px 20px", fontSize: "12px", color: "#64748b" }}>{student.dept}</td>
                    <td style={{ padding: "12px 20px", fontSize: "13px", color: "#60a5fa" }}>{student.gpa}</td>
                    <td style={{ padding: "12px 20px" }}>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <button
                          onClick={() => handleEditClick(student)}
                          style={{
                            padding: "4px 12px",
                            borderRadius: "6px",
                            background: "#06b6d410",
                            border: "1px solid #06b6d430",
                            color: "#06b6d4",
                            cursor: "pointer",
                            fontSize: "11px",
                          }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(student.id)}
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
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Student Modal */}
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
            <h3 style={{ color: "white", fontSize: "20px", marginBottom: "20px" }}>Add New Student</h3>
            
            <input
              placeholder="Full Name"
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
              placeholder="Roll Number"
              value={formData.roll_no}
              onChange={(e) => setFormData({ ...formData, roll_no: e.target.value })}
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
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
              placeholder="Department"
              value={formData.dept}
              onChange={(e) => setFormData({ ...formData, dept: e.target.value })}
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
              placeholder="GPA"
              value={formData.gpa}
              onChange={(e) => setFormData({ ...formData, gpa: e.target.value })}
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
                Add Student
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Student Modal */}
      {showEditModal && (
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
            <h3 style={{ color: "white", fontSize: "20px", marginBottom: "20px" }}>Edit Student</h3>
            
            <input
              placeholder="Full Name"
              value={editData.name}
              onChange={(e) => setEditData({ ...editData, name: e.target.value })}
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
              placeholder="Roll Number"
              value={editData.roll_no}
              onChange={(e) => setEditData({ ...editData, roll_no: e.target.value })}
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
              placeholder="Email"
              value={editData.email}
              onChange={(e) => setEditData({ ...editData, email: e.target.value })}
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
              placeholder="Department"
              value={editData.dept}
              onChange={(e) => setEditData({ ...editData, dept: e.target.value })}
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
              placeholder="GPA"
              value={editData.gpa}
              onChange={(e) => setEditData({ ...editData, gpa: e.target.value })}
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
                onClick={() => setShowEditModal(false)}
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
                onClick={handleUpdate}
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
                Update Student
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}