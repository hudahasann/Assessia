import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:8000";

export default function AttendancePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editData, setEditData] = useState({ id: null, status: "" });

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

  const fetchAttendance = async () => {
    try {
      const response = await axios.get(`${API_URL}/attendance`);
      setAttendance(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching attendance:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  const handleEdit = (record) => {
    setEditData({
      id: record.id,
      status: record.status
    });
    setShowEditModal(true);
  };

  const handleUpdate = async () => {
    try {
      await axios.put(`${API_URL}/attendance/${editData.id}`, {
        status: editData.status
      });
      setShowEditModal(false);
      fetchAttendance();
      alert("Attendance updated successfully!");
    } catch (error) {
      console.error("Error updating attendance:", error);
      alert("Error updating attendance");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this attendance record?")) {
      try {
        await axios.delete(`${API_URL}/attendance/${id}`);
        fetchAttendance();
        alert("Attendance deleted successfully!");
      } catch (error) {
        console.error("Error deleting attendance:", error);
        alert("Error deleting attendance");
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
        <div style={{ color: "#06b6d4" }}>Loading attendance...</div>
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
          <h1 style={{ fontSize: "28px", color: "white" }}>Attendance</h1>
          <p style={{ color: "#64748b", fontSize: "14px" }}>Track student attendance records</p>
        </div>

        <div style={{ borderRadius: "12px", background: "#0f1117", border: "1px solid #1a1d24", overflow: "auto" }}>
          <div style={{ padding: "16px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 2fr 1.5fr 1fr 1.5fr", gap: "16px", padding: "12px", borderBottom: "1px solid #1a1d24", color: "#64748b", fontSize: "12px" }}>
              <div>Student Name</div>
              <div>Course</div>
              <div>Date</div>
              <div>Status</div>
              <div>Actions</div>
            </div>
            {attendance.length === 0 ? (
              <div style={{ padding: "40px", textAlign: "center", color: "#64748b" }}>
                No attendance records found.
              </div>
            ) : (
              attendance.map((record) => {
                let statusColor = record.status === "Present" ? "#4ade80" : record.status === "Late" ? "#fbbf24" : "#f87171";
                let statusBg = record.status === "Present" ? "#4ade8010" : record.status === "Late" ? "#fbbf2410" : "#f8717110";
                return (
                  <div key={record.id} style={{ display: "grid", gridTemplateColumns: "2fr 2fr 1.5fr 1fr 1.5fr", gap: "16px", padding: "12px", borderBottom: "1px solid #1a1d24" }}>
                    <div style={{ color: "#e2e8f0", fontSize: "13px" }}>{record.student_name}</div>
                    <div style={{ color: "#64748b", fontSize: "13px" }}>{record.course_name}</div>
                    <div style={{ color: "#64748b", fontSize: "13px" }}>{record.date}</div>
                    <div>
                      <span style={{ padding: "4px 10px", borderRadius: "20px", fontSize: "11px", background: statusBg, color: statusColor }}>
                        {record.status}
                      </span>
                    </div>
                    <div>
                      <button
                        onClick={() => handleEdit(record)}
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
                        onClick={() => handleDelete(record.id)}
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
                );
              })
            )}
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
            <h3 style={{ color: "white", fontSize: "20px", marginBottom: "20px" }}>Edit Attendance</h3>
            
            <select
              value={editData.status}
              onChange={(e) => setEditData({ ...editData, status: e.target.value })}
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
            >
              <option value="Present">Present</option>
              <option value="Late">Late</option>
              <option value="Absent">Absent</option>
            </select>
            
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