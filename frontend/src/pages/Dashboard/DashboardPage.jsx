import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const API_URL = "http://localhost:8000";

export default function DashboardPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [dashboardData, setDashboardData] = useState({
    totalStudents: 0,
    totalCourses: 0,
    avgGpa: 0,
    attendanceRate: 0,
    recentStudents: [],
    gpaTrend: [],
    attendanceDistribution: { present: 0, absent: 0, late: 0 },
    deptPerformance: []
  });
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

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get(`${API_URL}/dashboard`);
      setDashboardData(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const gpaTrendData = {
    labels: dashboardData.gpaTrend.map(item => item.week),
    datasets: [{
      label: "Average GPA",
      data: dashboardData.gpaTrend.map(item => item.gpa),
      borderColor: "#06b6d4",
      backgroundColor: "rgba(6, 182, 212, 0.1)",
      fill: true,
      tension: 0.4,
    }],
  };

  const attendanceData = {
    labels: ["Present", "Absent", "Late"],
    datasets: [{
      data: [
        dashboardData.attendanceDistribution.present,
        dashboardData.attendanceDistribution.absent,
        dashboardData.attendanceDistribution.late
      ],
      backgroundColor: ["#06b6d4", "#f87171", "#fbbf24"],
      borderWidth: 0,
    }],
  };

  const departmentData = {
    labels: dashboardData.deptPerformance.map(item => item.dept),
    datasets: [{
      label: "Average GPA",
      data: dashboardData.deptPerformance.map(item => item.gpa),
      backgroundColor: "rgba(6, 182, 212, 0.6)",
      borderRadius: 8,
    }],
  };

  const stats = [
    { label: "Total Students", value: dashboardData.totalStudents, color: "#06b6d4" },
    { label: "Average GPA", value: dashboardData.avgGpa.toFixed(2), color: "#60a5fa" },
    { label: "Attendance Rate", value: `${dashboardData.attendanceRate}%`, color: "#a78bfa" },
    { label: "Active Courses", value: dashboardData.totalCourses, color: "#fbbf24" },
  ];

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { labels: { color: "#64748b", font: { size: 11 } } } },
    scales: {
      y: { grid: { color: "#1a1d24" }, ticks: { color: "#64748b" } },
      x: { grid: { color: "#1a1d24" }, ticks: { color: "#64748b" } },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: "bottom", labels: { color: "#64748b", font: { size: 11 } } } },
  };

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  if (loading) {
    return (
      <div style={{ display: "flex", minHeight: "100vh", background: "#05070a", alignItems: "center", justifyContent: "center" }}>
        <div style={{ color: "#06b6d4" }}>Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#05070a" }}>
      {/* Sidebar */}
      <div style={{ width: "260px", background: "#0a0c12", borderRight: "1px solid #1a1d24", padding: "24px 16px", position: "fixed", height: "100vh", overflowY: "auto" }}>
        <div style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "32px", paddingLeft: "8px" }}>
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
        <div style={{ marginBottom: "32px" }}>
          <h1 style={{ fontSize: "28px", fontWeight: "600", color: "white" }}>Dashboard</h1>
          <p style={{ color: "#64748b", fontSize: "14px", marginTop: "4px" }}>Real-time academic performance analytics</p>
        </div>

        {/* Stats Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", marginBottom: "32px" }}>
          {stats.map((stat, i) => (
            <div key={i} style={{ padding: "20px", borderRadius: "16px", background: "#0f1117", border: "1px solid #1a1d24" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: stat.color }}></div>
              </div>
              <p style={{ fontSize: "32px", fontWeight: "700", color: "white", marginBottom: "4px" }}>{stat.value}</p>
              <p style={{ fontSize: "13px", color: "#64748b" }}>{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Charts Row 1 */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "20px", marginBottom: "32px" }}>
          <div style={{ padding: "20px", borderRadius: "16px", background: "#0f1117", border: "1px solid #1a1d24" }}>
            <h3 style={{ color: "white", fontSize: "16px", marginBottom: "16px", fontWeight: "500" }}>GPA Performance Trend</h3>
            <div style={{ height: "280px" }}>
              <Line data={gpaTrendData} options={chartOptions} />
            </div>
          </div>

          <div style={{ padding: "20px", borderRadius: "16px", background: "#0f1117", border: "1px solid #1a1d24" }}>
            <h3 style={{ color: "white", fontSize: "16px", marginBottom: "16px", fontWeight: "500" }}>Attendance Distribution</h3>
            <div style={{ height: "280px" }}>
              <Doughnut data={attendanceData} options={doughnutOptions} />
            </div>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "20px", marginBottom: "32px" }}>
          <div style={{ padding: "20px", borderRadius: "16px", background: "#0f1117", border: "1px solid #1a1d24" }}>
            <h3 style={{ color: "white", fontSize: "16px", marginBottom: "16px", fontWeight: "500" }}>Performance by Department</h3>
            <div style={{ height: "280px" }}>
              <Bar data={departmentData} options={chartOptions} />
            </div>
          </div>

          <div style={{ borderRadius: "16px", background: "#0f1117", border: "1px solid #1a1d24", overflow: "hidden" }}>
            <div style={{ padding: "20px", borderBottom: "1px solid #1a1d24" }}>
              <h3 style={{ color: "white", fontSize: "16px", fontWeight: "500" }}>Recent Students</h3>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid #1a1d24" }}>
                    <th style={{ textAlign: "left", padding: "12px 16px", fontSize: "11px", fontWeight: "500", color: "#64748b" }}>Name</th>
                    <th style={{ textAlign: "left", padding: "12px 16px", fontSize: "11px", fontWeight: "500", color: "#64748b" }}>Roll No</th>
                    <th style={{ textAlign: "left", padding: "12px 16px", fontSize: "11px", fontWeight: "500", color: "#64748b" }}>GPA</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboardData.recentStudents.map((student, i) => (
                    <tr key={i} style={{ borderBottom: i < dashboardData.recentStudents.length - 1 ? "1px solid #1a1d24" : "none" }}>
                      <td style={{ padding: "12px 16px", fontSize: "13px", color: "#e2e8f0" }}>{student.name}</td>
                      <td style={{ padding: "12px 16px", fontSize: "12px", color: "#64748b" }}>{student.roll_no}</td>
                      <td style={{ padding: "12px 16px", fontSize: "13px", fontWeight: "500", color: "#60a5fa" }}>{student.gpa}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ display: "flex", gap: "16px", justifyContent: "flex-end", padding: "16px 0" }}>
          <button style={{ padding: "8px 20px", borderRadius: "8px", background: "#1a1d24", border: "none", color: "#64748b", fontSize: "12px", cursor: "pointer" }}>Export Report</button>
          <button style={{ padding: "8px 20px", borderRadius: "8px", background: "#06b6d4", border: "none", color: "white", fontSize: "12px", cursor: "pointer" }}>Generate Analytics</button>
        </div>
      </div>
    </div>
  );
}