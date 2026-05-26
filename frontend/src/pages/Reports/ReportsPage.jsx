import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:8000";

export default function ReportsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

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

  const fetchReports = async () => {
    try {
      const response = await axios.get(`${API_URL}/reports`);
      setReports(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching reports:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const downloadReport = async (reportType) => {
    try {
      const response = await axios.get(`${API_URL}/download-report/${reportType}`, {
        responseType: "blob"
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${reportType}_report.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      
      alert(`${reportType} report downloaded successfully!`);
    } catch (error) {
      console.error("Error downloading report:", error);
      alert("Error downloading report");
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
        <div style={{ color: "#06b6d4" }}>Loading reports...</div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#05070a" }}>
      {/* Sidebar */}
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

      {/* Main Content */}
      <div style={{ marginLeft: "260px", flex: 1, padding: "32px" }}>
        <div style={{ marginBottom: "32px" }}>
          <h1 style={{ fontSize: "28px", color: "white" }}>Reports</h1>
          <p style={{ color: "#64748b", fontSize: "14px" }}>Generate and download academic reports</p>
        </div>

        <div style={{ borderRadius: "12px", background: "#0f1117", border: "1px solid #1a1d24", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #1a1d24" }}>
                <th style={{ textAlign: "left", padding: "12px 20px", color: "#64748b", fontSize: "12px" }}>Report Title</th>
                <th style={{ textAlign: "left", padding: "12px 20px", color: "#64748b", fontSize: "12px" }}>Type</th>
                <th style={{ textAlign: "left", padding: "12px 20px", color: "#64748b", fontSize: "12px" }}>Date</th>
                <th style={{ textAlign: "left", padding: "12px 20px", color: "#64748b", fontSize: "12px" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report, i) => (
                <tr key={i} style={{ borderBottom: i < reports.length - 1 ? "1px solid #1a1d24" : "none" }}>
                  <td style={{ padding: "12px 20px", color: "#e2e8f0" }}>{report.title}</td>
                  <td style={{ padding: "12px 20px", color: "#64748b" }}>{report.type}</td>
                  <td style={{ padding: "12px 20px", color: "#64748b" }}>{report.date}</td>
                  <td style={{ padding: "12px 20px" }}>
                    <button
                      onClick={() => downloadReport(report.type)}
                      style={{
                        padding: "4px 12px",
                        borderRadius: "6px",
                        background: "#06b6d410",
                        border: "1px solid #06b6d430",
                        color: "#06b6d4",
                        cursor: "pointer"
                      }}
                    >
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}