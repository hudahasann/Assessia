import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:8000";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Check in admin table
      const adminRes = await axios.get(`${API_URL}/admin`);
      const admin = adminRes.data.find(a => a.email === email && a.password === password);
      
      if (admin) {
        localStorage.setItem("userRole", "admin");
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userName", admin.name);
        navigate("/dashboard");
        setLoading(false);
        return;
      }
      
      // Check in student table
      const studentRes = await axios.get(`${API_URL}/students`);
      const student = studentRes.data.find(s => s.email === email && s.password === password);
      
      if (student) {
        localStorage.setItem("userRole", "student");
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userName", student.name);
        localStorage.setItem("studentId", student.id);
        navigate("/student-dashboard");
        setLoading(false);
        return;
      }
      
      setError("Invalid email or password");
      setLoading(false);
      
    } catch (err) {
      console.error("Login error:", err);
      setError("Server error. Please make sure backend is running.");
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#05070a",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden"
    }}>
      <div className="glow-top"></div>
      <div className="glow-bottom"></div>

      <div style={{
        maxWidth: "400px",
        width: "100%",
        margin: "1rem",
        padding: "2rem",
        borderRadius: "1rem",
        background: "rgba(15, 17, 23, 0.8)",
        backdropFilter: "blur(16px)",
        border: "0.5px solid rgba(255, 255, 255, 0.08)",
        position: "relative",
        zIndex: 2
      }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{
            fontSize: "1.8rem",
            fontWeight: "bold",
            marginBottom: "0.5rem"
          }}>
            <span style={{ color: "white" }}>Assess</span>
            <span style={{
              background: "linear-gradient(135deg, #06b6d4, #60a5fa)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent"
            }}>ia</span>
          </div>
          <p style={{ color: "#64748b", fontSize: "0.875rem" }}>Sign in to your account</p>
        </div>

        {error && (
          <div style={{
            background: "rgba(239, 68, 68, 0.1)",
            border: "0.5px solid rgba(239, 68, 68, 0.3)",
            color: "#f87171",
            padding: "0.75rem",
            borderRadius: "0.5rem",
            marginBottom: "1.5rem",
            fontSize: "0.75rem",
            textAlign: "center"
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: "1.25rem" }}>
            <label style={{
              display: "block",
              fontSize: "0.75rem",
              fontWeight: "500",
              color: "#94a3b8",
              marginBottom: "0.5rem"
            }}>
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              style={{
                width: "100%",
                padding: "0.75rem",
                borderRadius: "0.5rem",
                background: "rgba(0, 0, 0, 0.3)",
                border: "0.5px solid rgba(255, 255, 255, 0.08)",
                color: "#ffffff",
                fontSize: "0.875rem",
                outline: "none",
                transition: "all 0.2s"
              }}
              onFocus={(e) => e.target.style.borderColor = "#06b6d4"}
              onBlur={(e) => e.target.style.borderColor = "rgba(255, 255, 255, 0.08)"}
            />
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <label style={{
              display: "block",
              fontSize: "0.75rem",
              fontWeight: "500",
              color: "#94a3b8",
              marginBottom: "0.5rem"
            }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              style={{
                width: "100%",
                padding: "0.75rem",
                borderRadius: "0.5rem",
                background: "rgba(0, 0, 0, 0.3)",
                border: "0.5px solid rgba(255, 255, 255, 0.08)",
                color: "#ffffff",
                fontSize: "0.875rem",
                outline: "none",
                transition: "all 0.2s"
              }}
              onFocus={(e) => e.target.style.borderColor = "#06b6d4"}
              onBlur={(e) => e.target.style.borderColor = "rgba(255, 255, 255, 0.08)"}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "0.75rem",
              borderRadius: "0.5rem",
              background: loading ? "#475569" : "#ffffff",
              color: loading ? "#94a3b8" : "#05070a",
              fontSize: "0.875rem",
              fontWeight: "600",
              border: "none",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "all 0.2s"
            }}
            onMouseEnter={(e) => {
              if (!loading) e.target.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              if (!loading) e.target.style.transform = "translateY(0)";
            }}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}