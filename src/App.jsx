import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Profiles from "./pages/Profiles";
import About from "./pages/About";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import { useAuth } from "./context/AuthContext";

export default function App() {
  const { isAuthenticated, user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };
  return (
    <>
      <nav style={styles.nav}>
        <div style={styles.navContainer}>
          <div style={styles.logo}>
            <span style={styles.logoIcon}>👥</span>
            <span style={styles.logoText}>ProfileHub</span>
          </div>
          <div style={styles.navLinks}>
            <Link to="/" style={styles.navLink}>Home</Link>
            <Link to="/profiles" style={styles.navLink}>Profiles</Link>
            <Link to="/about" style={styles.navLink}>About</Link>
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" style={styles.navLink}>Dashboard</Link>
                <div style={styles.userInfo}>
                  <span style={styles.userName}>👤 {user?.name || user?.email}</span>
                  <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" style={styles.navLink}>Login</Link>
                <Link to="/register" style={styles.navButton}>Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profiles" element={<Profiles />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </>
  );
}

const styles = {
  nav: {
    backgroundColor: "white",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  navContainer: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "16px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "24px",
    fontWeight: "700",
    color: "#1a202c",
  },
  logoIcon: {
    fontSize: "28px",
  },
  logoText: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  navLinks: {
    display: "flex",
    gap: "24px",
    alignItems: "center",
  },
  navLink: {
    color: "#4a5568",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "500",
    padding: "8px 12px",
    borderRadius: "6px",
    transition: "all 0.2s",
  },
  navButton: {
    color: "white",
    backgroundColor: "#3b82f6",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "600",
    padding: "10px 20px",
    borderRadius: "8px",
    transition: "all 0.2s",
  },
  userInfo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "8px 16px",
    backgroundColor: "#f7fafc",
    borderRadius: "8px",
  },
  userName: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#2d3748",
  },
  logoutBtn: {
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    padding: "6px 14px",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
  },
};