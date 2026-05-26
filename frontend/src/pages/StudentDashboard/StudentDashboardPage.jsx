import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:8000";

export default function StudentDashboardPage() {
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [marks, setMarks] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudentData = async () => {
      try {
        const userEmail = localStorage.getItem("userEmail");
        
        if (!userEmail) {
          navigate("/login");
          return;
        }

        // Fetch all students from API
        const response = await axios.get(`${API_URL}/read`);
        const students = response.data;
        
        // Find logged-in student by email
        const loggedInStudent = students.find(s => s.email === userEmail);
        
        if (loggedInStudent) {
          setStudent({
            id: loggedInStudent.id,
            name: loggedInStudent.name,
            roll: loggedInStudent.roll_no,
            email: loggedInStudent.email,
            department: loggedInStudent.dept,
            gpa: loggedInStudent.gpa,
            semester: "6th"
          });
        } else {
          setError("Student not found. Please contact admin.");
        }
        
        // TODO: Fetch marks and attendance from API when you create those endpoints
        // For now, using demo data structure
        setMarks([
          { course: "Data Structures", marks: 85, grade: "A", credits: 3 },
          { course: "Database Systems", marks: 78, grade: "B+", credits: 3 },
          { course: "Operating Systems", marks: 82, grade: "A-", credits: 3 },
          { course: "Web Development", marks: 91, grade: "A+", credits: 3 },
          { course: "Software Engineering", marks: 88, grade: "A", credits: 3 },
        ]);

        setAttendance([
          { week: "Week 1", present: 5, total: 5, percent: 100 },
          { week: "Week 2", present: 4, total: 5, percent: 80 },
          { week: "Week 3", present: 5, total: 5, percent: 100 },
          { week: "Week 4", present: 4, total: 5, percent: 80 },
          { week: "Week 5", present: 5, total: 5, percent: 100 },
          { week: "Week 6", present: 4, total: 5, percent: 80 },
        ]);
        
        setLoading(false);
      } catch (err) {
        console.error("Error fetching student data:", err);
        setError("Failed to load data. Please make sure backend is running.");
        setLoading(false);
      }
    };

    fetchStudentData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", background: "#05070a", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ color: "#06b6d4" }}>Loading your data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ minHeight: "100vh", background: "#05070a", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "16px" }}>
        <div style={{ color: "#f87171", fontSize: "14px" }}>{error}</div>
        <button onClick={() => navigate("/login")} style={{ padding: "8px 16px", borderRadius: "8px", background: "#06b6d4", border: "none", color: "white", cursor: "pointer" }}>Go to Login</button>
      </div>
    );
  }

  if (!student) {
    return (
      <div style={{ minHeight: "100vh", background: "#05070a", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "16px" }}>
        <div style={{ color: "#f87171", fontSize: "14px" }}>No student data found</div>
        <button onClick={() => navigate("/login")} style={{ padding: "8px 16px", borderRadius: "8px", background: "#06b6d4", border: "none", color: "white", cursor: "pointer" }}>Go to Login</button>
      </div>
    );
  }

  const totalPresent = attendance.reduce((sum, w) => sum + w.present, 0);
  const totalClasses = attendance.reduce((sum, w) => sum + w.total, 0);
  const attendancePercent = totalClasses > 0 ? ((totalPresent / totalClasses) * 100).toFixed(0) : 0;
  const totalMarks = marks.reduce((sum, m) => sum + m.marks, 0);
  const avgGpa = marks.length > 0 ? (totalMarks / marks.length / 25).toFixed(2) : student.gpa.toFixed(2);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#05070a" }}>
      {/* Sidebar */}
      <div style={{ width: "260px", background: "#0a0c12", borderRight: "1px solid #1a1d24", padding: "24px 16px", position: "fixed", height: "100vh", overflowY: "auto" }}>
        <div style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "32px" }}>
          <span style={{ color: "white" }}>Assess</span>
          <span style={{ background: "linear-gradient(135deg, #06b6d4, #60a5fa)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>ia</span>
        </div>
        
        <div style={{ marginBottom: "24px", padding: "12px", background: "#1a1d24", borderRadius: "12px" }}>
          <p style={{ fontSize: "11px", color: "#64748b", marginBottom: "4px" }}>Welcome,</p>
          <p style={{ fontSize: "14px", fontWeight: "600", color: "white" }}>{student.name}</p>
          <p style={{ fontSize: "11px", color: "#64748b", marginTop: "4px" }}>{student.roll}</p>
          <p style={{ fontSize: "10px", color: "#475569", marginTop: "4px" }}>{student.department}</p>
        </div>

        <nav>
          {["Dashboard", "My Marks", "Attendance", "Profile"].map((item) => (
            <button
              key={item}
              style={{
                display: "block",
                width: "100%",
                textAlign: "left",
                padding: "10px 12px",
                marginBottom: "4px",
                borderRadius: "8px",
                background: item === "Dashboard" ? "#1a1d24" : "transparent",
                border: "none",
                color: item === "Dashboard" ? "white" : "#64748b",
                fontSize: "14px",
                cursor: "pointer"
              }}
            >
              {item}
            </button>
          ))}
        </nav>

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
      <div style={{ marginLeft: "260px", flex: 1, padding: "32px", overflowY: "auto" }}>
        <div style={{ marginBottom: "32px" }}>
          <h1 style={{ fontSize: "28px", fontWeight: "600", color: "white" }}>Student Dashboard</h1>
          <p style={{ color: "#64748b", fontSize: "14px", marginTop: "4px" }}>Welcome back, {student.name}</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginBottom: "32px" }}>
          <div style={{ padding: "20px", borderRadius: "16px", background: "#0f1117", border: "1px solid #1a1d24" }}>
            <p style={{ fontSize: "12px", color: "#64748b", marginBottom: "8px" }}>Current GPA</p>
            <p style={{ fontSize: "36px", fontWeight: "700", color: "#60a5fa" }}>{avgGpa}</p>
            <p style={{ fontSize: "11px", color: "#4ade80", marginTop: "4px" }}>Semester {student.semester}</p>
          </div>

          <div style={{ padding: "20px", borderRadius: "16px", background: "#0f1117", border: "1px solid #1a1d24" }}>
            <p style={{ fontSize: "12px", color: "#64748b", marginBottom: "8px" }}>Attendance Rate</p>
            <p style={{ fontSize: "36px", fontWeight: "700", color: attendancePercent >= 75 ? "#4ade80" : "#f87171" }}>{attendancePercent}%</p>
            <p style={{ fontSize: "11px", color: attendancePercent >= 75 ? "#4ade80" : "#f87171", marginTop: "4px" }}>
              {attendancePercent >= 75 ? "Good standing" : "Needs improvement"}
            </p>
          </div>

          <div style={{ padding: "20px", borderRadius: "16px", background: "#0f1117", border: "1px solid #1a1d24" }}>
            <p style={{ fontSize: "12px", color: "#64748b", marginBottom: "8px" }}>Courses Enrolled</p>
            <p style={{ fontSize: "36px", fontWeight: "700", color: "white" }}>{marks.length}</p>
            <p style={{ fontSize: "11px", color: "#64748b", marginTop: "4px" }}>Current semester</p>
          </div>
        </div>

        <div style={{ borderRadius: "16px", background: "#0f1117", border: "1px solid #1a1d24", overflow: "hidden" }}>
          <div style={{ padding: "20px", borderBottom: "1px solid #1a1d24" }}>
            <h3 style={{ color: "white", fontSize: "16px" }}>Current Marks</h3>
            <p style={{ color: "#64748b", fontSize: "12px", marginTop: "4px" }}>Your academic performance this semester</p>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid #1a1d24" }}>
                  <th style={{ textAlign: "left", padding: "12px 20px", fontSize: "11px", color: "#64748b" }}>Course</th>
                  <th style={{ textAlign: "left", padding: "12px 20px", fontSize: "11px", color: "#64748b" }}>Marks</th>
                  <th style={{ textAlign: "left", padding: "12px 20px", fontSize: "11px", color: "#64748b" }}>Grade</th>
                  <th style={{ textAlign: "left", padding: "12px 20px", fontSize: "11px", color: "#64748b" }}>Credits</th>
                </tr>
              </thead>
              <tbody>
                {marks.map((course, i) => {
                  let gradeColor = "#4ade80";
                  if (course.grade === "B+") gradeColor = "#60a5fa";
                  if (course.grade === "A-") gradeColor = "#a78bfa";
                  
                  return (
                    <tr key={i} style={{ borderBottom: i < marks.length - 1 ? "1px solid #1a1d24" : "none" }}>
                      <td style={{ padding: "12px 20px", fontSize: "13px", color: "#e2e8f0" }}>{course.course}</td>
                      <td style={{ padding: "12px 20px", fontSize: "13px", color: "#60a5fa" }}>{course.marks}%</td>
                      <td style={{ padding: "12px 20px" }}>
                        <span style={{ padding: "4px 10px", borderRadius: "20px", fontSize: "11px", background: `${gradeColor}20`, color: gradeColor }}>{course.grade}</span>
                      </td>
                      <td style={{ padding: "12px 20px", fontSize: "13px", color: "#64748b" }}>{course.credits}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div style={{ marginTop: "24px", padding: "16px", borderRadius: "12px", background: "#0f1117", border: "1px solid #1a1d24" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <p style={{ fontSize: "11px", color: "#64748b" }}>Academic Standing</p>
              <p style={{ fontSize: "13px", color: avgGpa >= 3.0 ? "#4ade80" : "#fbbf24" }}>{avgGpa >= 3.0 ? "Good Standing" : "Satisfactory"}</p>
            </div>
            <div>
              <p style={{ fontSize: "11px", color: "#64748b" }}>Credits Completed</p>
              <p style={{ fontSize: "13px", color: "white" }}>{marks.reduce((sum, m) => sum + m.credits, 0)}</p>
            </div>
            <div>
              <p style={{ fontSize: "11px", color: "#64748b" }}>Program</p>
              <p style={{ fontSize: "13px", color: "white" }}>Bachelor of {student.department}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}