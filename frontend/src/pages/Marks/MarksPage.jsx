import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:8000";

export default function MarksPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [marks, setMarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editData, setEditData] = useState({ id: null, marks_obtained: "", grade: "" });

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

  const fetchMarks = async () => {
    try {
      const response = await axios.get(`${API_URL}/marks`);
      setMarks(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching marks:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMarks();
  }, []);

  const handleEdit = (mark) => {
    setEditData({
      id: mark.id,
      marks_obtained: mark.marks_obtained,
      grade: mark.grade
    });
    setShowEditModal(true);
  };

  const handleUpdate = async () => {
    try {
      await axios.put(`${API_URL}/marks/${editData.id}`, {
        marks_obtained: parseInt(editData.marks_obtained),
        grade: editData.grade
      });
      setShowEditModal(false);
      fetchMarks();
      alert("Mark updated successfully!");
    } catch (error) {
      console.error("Error updating mark:", error);
      alert("Error updating mark");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this mark?")) {
      try {
        await axios.delete(`${API_URL}/marks/${id}`);
        fetchMarks();
        alert("Mark deleted successfully!");
      } catch (error) {
        console.error("Error deleting mark:", error);
        alert("Error deleting mark");
      }
    }
  };

  const getGradeColor = (grade) => {
    if (grade === "A+" || grade === "A") return "#4ade80";
    if (grade === "B+" || grade === "B") return "#60a5fa";
    if (grade === "C") return "#fbbf24";
    return "#f87171";
  };

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  if (loading) {
    return (
      <div style={{ display: "flex", minHeight: "100vh", background: "#05070a", alignItems: "center", justifyContent: "center" }}>
        <div style={{ color: "#06b6d4" }}>Loading marks...</div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#05070a" }}>
      <div style={{ width: "260px", background: "#0a0c12", borderRight: "1px solid #1a1d24", padding: "24px 16px", position: "fixed", height: "100vh" }}>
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
              cursor: "pointer"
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
            cursor: "pointer"
          }}
        >
          Sign out
        </button>
      </div>

      <div style={{ marginLeft: "260px", flex: 1, padding: "32px" }}>
        <div style={{ marginBottom: "32px" }}>
          <h1 style={{ fontSize: "28px", color: "white" }}>Marks & Grades</h1>
          <p style={{ color: "#64748b", fontSize: "14px" }}>Manage student marks and grade records</p>
        </div>

        <div style={{ borderRadius: "12px", background: "#0f1117", border: "1px solid #1a1d24", overflow: "auto" }}>
          <div style={{ padding: "16px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 2fr 1fr 1fr 1.5fr", gap: "16px", padding: "12px", borderBottom: "1px solid #1a1d24", color: "#64748b", fontSize: "12px" }}>
              <div>Student Name</div>
              <div>Roll No</div>
              <div>Course</div>
              <div>Marks</div>
              <div>Grade</div>
              <div>Actions</div>
            </div>
            {marks.map((m) => (
              <div key={m.id} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 2fr 1fr 1fr 1.5fr", gap: "16px", padding: "12px", borderBottom: "1px solid #1a1d24" }}>
                <div style={{ color: "#e2e8f0", fontSize: "13px" }}>{m.student_name}</div>
                <div style={{ color: "#64748b", fontSize: "13px" }}>{m.roll_no}</div>
                <div style={{ color: "#64748b", fontSize: "13px" }}>{m.course_name}</div>
                <div style={{ color: "#60a5fa", fontSize: "13px" }}>{m.marks_obtained}%</div>
                <div>
                  <span style={{
                    padding: "4px 10px",
                    borderRadius: "20px",
                    fontSize: "11px",
                    background: `${getGradeColor(m.grade)}20`,
                    color: getGradeColor(m.grade)
                  }}>
                    {m.grade}
                  </span>
                </div>
                <div>
                  <button
                    onClick={() => handleEdit(m)}
                    style={{
                      padding: "4px 10px",
                      borderRadius: "6px",
                      background: "#06b6d410",
                      border: "1px solid #06b6d430",
                      color: "#06b6d4",
                      cursor: "pointer",
                      fontSize: "11px",
                      marginRight: "8px"
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(m.id)}
                    style={{
                      padding: "4px 10px",
                      borderRadius: "6px",
                      background: "#ef444410",
                      border: "1px solid #ef444430",
                      color: "#f87171",
                      cursor: "pointer",
                      fontSize: "11px"
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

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
            zIndex: 1000
          }}
        >
          <div
            style={{
              background: "#0f1117",
              padding: "28px",
              borderRadius: "16px",
              width: "400px",
              border: "1px solid #1a1d24"
            }}
          >
            <h3 style={{ color: "white", fontSize: "20px", marginBottom: "20px" }}>Edit Marks</h3>
            
            <input
              type="number"
              placeholder="Marks Obtained"
              value={editData.marks_obtained}
              onChange={(e) => setEditData({ ...editData, marks_obtained: e.target.value })}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "12px",
                borderRadius: "8px",
                background: "#1a1d24",
                border: "none",
                color: "white",
                fontSize: "14px"
              }}
            />
            
            <input
              placeholder="Grade (A, B+, etc.)"
              value={editData.grade}
              onChange={(e) => setEditData({ ...editData, grade: e.target.value })}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "20px",
                borderRadius: "8px",
                background: "#1a1d24",
                border: "none",
                color: "white",
                fontSize: "14px"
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
                  fontSize: "14px"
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
                  fontSize: "14px"
                }}
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}