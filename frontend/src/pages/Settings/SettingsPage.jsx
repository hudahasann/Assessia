import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:8000";

export default function SettingsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    role: "",
    notifications: true,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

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

  const fetchProfile = async () => {
    try {
      const userRole = localStorage.getItem("userRole");
      const userEmail = localStorage.getItem("userEmail");
      
      if (userRole === "admin") {
        const response = await axios.get(`${API_URL}/admin`);
        const admin = response.data.find(a => a.email === userEmail);
        if (admin) {
          setProfile({
            name: admin.name,
            email: admin.email,
            role: "Administrator",
            notifications: true,
          });
        }
      } else {
        const response = await axios.get(`${API_URL}/students`);
        const student = response.data.find(s => s.email === userEmail);
        if (student) {
          setProfile({
            name: student.name,
            email: student.email,
            role: "Student",
            notifications: true,
          });
        }
      }
      setLoading(false);
    } catch (error) {
      console.error("Error fetching profile:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    
    try {
      const userRole = localStorage.getItem("userRole");
      const userEmail = localStorage.getItem("userEmail");
      
      if (userRole === "admin") {
        await axios.put(`${API_URL}/update-admin`, {
          email: userEmail,
          name: profile.name,
          newEmail: profile.email
        });
      } else {
        await axios.put(`${API_URL}/update-student`, {
          email: userEmail,
          name: profile.name,
          newEmail: profile.email
        });
      }
      
      localStorage.setItem("userEmail", profile.email);
      setMessage({ type: "success", text: "Profile updated successfully!" });
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      console.error("Error saving profile:", error);
      setMessage({ type: "error", text: "Error saving profile" });
      setTimeout(() => setMessage(""), 3000);
    }
    
    setSaving(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  if (loading) {
    return (
      <div style={{ display: "flex", minHeight: "100vh", background: "#05070a", alignItems: "center", justifyContent: "center" }}>
        <div style={{ color: "#06b6d4" }}>Loading profile...</div>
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

      <div style={{ marginLeft: "260px", flex: 1, padding: "32px" }}>
        <div style={{ marginBottom: "32px" }}>
          <h1 style={{ fontSize: "28px", color: "white" }}>Settings</h1>
          <p style={{ color: "#64748b", fontSize: "14px" }}>Manage your account preferences</p>
        </div>

        {message && (
          <div style={{
            padding: "12px",
            borderRadius: "8px",
            marginBottom: "20px",
            background: message.type === "success" ? "#4ade8010" : "#f8717110",
            border: `1px solid ${message.type === "success" ? "#4ade8030" : "#f8717130"}`,
            color: message.type === "success" ? "#4ade80" : "#f87171",
            textAlign: "center"
          }}>
            {message.text}
          </div>
        )}

        <div style={{ maxWidth: "600px" }}>
          <div style={{ borderRadius: "12px", background: "#0f1117", border: "1px solid #1a1d24", padding: "24px", marginBottom: "24px" }}>
            <h3 style={{ color: "white", marginBottom: "20px", fontSize: "18px" }}>Profile Information</h3>
            
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", color: "#64748b", fontSize: "12px", marginBottom: "6px" }}>Full Name</label>
              <input
                value={profile.name}
                onChange={(e) => setProfile({...profile, name: e.target.value})}
                style={{ width: "100%", padding: "10px", borderRadius: "8px", background: "#1a1d24", border: "none", color: "white" }}
              />
            </div>
            
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", color: "#64748b", fontSize: "12px", marginBottom: "6px" }}>Email Address</label>
              <input
                value={profile.email}
                onChange={(e) => setProfile({...profile, email: e.target.value})}
                style={{ width: "100%", padding: "10px", borderRadius: "8px", background: "#1a1d24", border: "none", color: "white" }}
              />
            </div>
            
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", color: "#64748b", fontSize: "12px", marginBottom: "6px" }}>Role</label>
              <input
                value={profile.role}
                disabled
                style={{ width: "100%", padding: "10px", borderRadius: "8px", background: "#1a1d24", border: "none", color: "#64748b" }}
              />
            </div>
          </div>

          <div style={{ borderRadius: "12px", background: "#0f1117", border: "1px solid #1a1d24", padding: "24px", marginBottom: "24px" }}>
            <h3 style={{ color: "white", marginBottom: "20px", fontSize: "18px" }}>Preferences</h3>
            
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <p style={{ color: "white", fontSize: "14px" }}>Email Notifications</p>
                <p style={{ color: "#64748b", fontSize: "12px" }}>Receive updates about student performance</p>
              </div>
              <button
                onClick={() => setProfile({...profile, notifications: !profile.notifications})}
                style={{
                  width: "50px",
                  height: "26px",
                  borderRadius: "30px",
                  background: profile.notifications ? "#06b6d4" : "#1a1d24",
                  border: "none",
                  cursor: "pointer",
                  position: "relative",
                }}
              >
                <span style={{
                  position: "absolute",
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  background: "white",
                  top: "3px",
                  left: profile.notifications ? "26px" : "4px",
                  transition: "0.2s",
                }}></span>
              </button>
            </div>
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              background: saving ? "#475569" : "#06b6d4",
              border: "none",
              color: "white",
              cursor: saving ? "not-allowed" : "pointer",
              fontSize: "14px",
            }}
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}