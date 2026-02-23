import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { isAuthenticated } = useAuth();
  
  const containerStyle = {
    minHeight: "calc(100vh - 64px)",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  };

  const headingStyle = {
    fontSize: "64px",
    fontWeight: "800",
    color: "white",
    marginBottom: "20px",
    textShadow: "0 4px 12px rgba(0, 0, 0, 0.2)"
  };

  const subheadingStyle = {
    fontSize: "24px",
    color: "rgba(255, 255, 255, 0.9)",
    marginBottom: "40px",
    fontWeight: "300"
  };

  const cardStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: "20px",
    padding: "40px 60px",
    maxWidth: "600px",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
    textAlign: "center"
  };

  const descStyle = {
    fontSize: "18px",
    color: "#555",
    lineHeight: "1.8",
    marginBottom: "30px"
  };

  const featureStyle = {
    display: "flex",
    justifyContent: "space-around",
    marginTop: "20px",
    gap: "20px"
  };

  const featureItemStyle = {
    fontSize: "48px"
  };

  const ctaContainerStyle = {
    marginTop: "30px",
    display: "flex",
    gap: "16px",
    justifyContent: "center",
    flexWrap: "wrap",
  };

  const primaryButtonStyle = {
    padding: "14px 32px",
    fontSize: "16px",
    fontWeight: "600",
    color: "white",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    textDecoration: "none",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)",
  };

  const secondaryButtonStyle = {
    padding: "14px 32px",
    fontSize: "16px",
    fontWeight: "600",
    color: "#667eea",
    background: "white",
    border: "2px solid #667eea",
    borderRadius: "10px",
    cursor: "pointer",
    textDecoration: "none",
    transition: "all 0.3s ease",
  };

  return (
    <div style={containerStyle}>
      <h1 style={headingStyle}>🏠 Welcome to ProfileHub</h1>
      <p style={subheadingStyle}>Connect, Share, and Engage</p>
      
      <div style={cardStyle}>
        <p style={descStyle}>
          Discover amazing people, share your story, and build meaningful connections.
          ProfileHub is your space to showcase who you are and connect with others.
        </p>
        
        <div style={featureStyle}>
          <span style={featureItemStyle}>👥</span>
          <span style={featureItemStyle}>❤️</span>
          <span style={featureItemStyle}>✨</span>
        </div>
        
        <div style={ctaContainerStyle}>
          {isAuthenticated ? (
            <>
              <Link to="/profiles" style={primaryButtonStyle}>
                View All Profiles
              </Link>
              <Link to="/dashboard" style={secondaryButtonStyle}>
                Go to Dashboard
              </Link>
            </>
          ) : (
            <>
              <Link to="/register" style={primaryButtonStyle}>
                Get Started - It's Free
              </Link>
              <Link to="/login" style={secondaryButtonStyle}>
                Login
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}