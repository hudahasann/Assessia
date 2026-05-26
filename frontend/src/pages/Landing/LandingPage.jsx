import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <>
      <div className="glow-top"></div>
      <div className="glow-bottom"></div>

      <nav className="navbar">
        <div className="logo-split">
          <span className="logo-assess">Assess</span>
          <span className="logo-ia">ia</span>
        </div>
        <button className="nav-link" onClick={() => navigate("/login")}>
          Sign in
        </button>
      </nav>

      <div className="hero">
        <div className="badge">
          <span className="badge-dot"></span>
          Academic Intelligence Platform
        </div>
        <h1>
          Enterprise insights for<br />
          <span className="gradient-text">academic performance</span>
        </h1>
        <p className="hero-subtitle">
          Unified platform for attendance analytics, grade tracking, and student progress monitoring.
        </p>
        <button className="btn-primary-hero" onClick={() => navigate("/login")}>
          Get started
        </button>
      </div>

      <div className="features">
        <div className="section-header">
          <div className="section-tag">Capabilities</div>
          <h2>Built for modern institutions</h2>
          <p>Comprehensive tools for academic operations</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Attendance intelligence</h3>
            <p>Real-time tracking with automated compliance reporting.</p>
          </div>
          <div className="feature-card">
            <h3>Performance analytics</h3>
            <p>GPA calculation, trend analysis, and academic insights.</p>
          </div>
          <div className="feature-card">
            <h3>Executive dashboard</h3>
            <p>Centralized visualization for data-driven decisions.</p>
          </div>
        </div>
      </div>

      <div className="footer">
        © 2026 Assessia — Academic Performance Monitoring Platform
      </div>
    </>
  );
}