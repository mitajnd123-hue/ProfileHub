export default function About() {
  const containerStyle = {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  };

  const cardStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: "24px",
    padding: "50px",
    maxWidth: "700px",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
    textAlign: "center"
  };

  const headingStyle = {
    fontSize: "42px",
    fontWeight: "700",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    marginBottom: "20px"
  };

  const subHeadingStyle = {
    fontSize: "20px",
    color: "#555",
    marginBottom: "30px",
    fontWeight: "400"
  };

  const descriptionStyle = {
    fontSize: "16px",
    color: "#666",
    lineHeight: "1.8",
    marginBottom: "20px",
    textAlign: "left"
  };

  const featureListStyle = {
    listStyle: "none",
    padding: "0",
    textAlign: "left",
    marginTop: "30px"
  };

  const featureItemStyle = {
    fontSize: "15px",
    color: "#555",
    padding: "12px 0",
    borderBottom: "1px solid #e0e0e0"
  };

  const iconStyle = {
    marginRight: "10px",
    fontSize: "20px"
  };

  const footerStyle = {
    marginTop: "40px",
    fontSize: "14px",
    color: "#888",
    fontStyle: "italic"
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={headingStyle}>About ProfileHub</h1>
        <p style={subHeadingStyle}>A React Learning Project</p>
        
        <p style={descriptionStyle}>
          ProfileHub is an interactive web application built with React to demonstrate 
          modern frontend development practices. This project showcases the power of 
          React Hooks and component-based architecture in creating dynamic user interfaces.
        </p>

        <ul style={featureListStyle}>
          <li style={featureItemStyle}>
            <span style={iconStyle}>⚛️</span>
            <strong>React Hooks:</strong> Leveraging useState, useEffect for state management
          </li>
          <li style={featureItemStyle}>
            <span style={iconStyle}>💾</span>
            <strong>Local Storage:</strong> Persistent data storage for likes and preferences
          </li>
          <li style={featureItemStyle}>
            <span style={iconStyle}>🎨</span>
            <strong>Modern UI:</strong> Gradient backgrounds, smooth animations, and responsive design
          </li>
          <li style={featureItemStyle}>
            <span style={iconStyle}>🔄</span>
            <strong>Dynamic Updates:</strong> Real-time state changes and interactive components
          </li>
          <li style={featureItemStyle}>
            <span style={iconStyle}>📱</span>
            <strong>User Interactions:</strong> Like, follow, edit bio, and upload photos
          </li>
        </ul>

        <p style={footerStyle}>
          Created with ❤️ by Mita | Powered by React + Vite
        </p>
      </div>
    </div>
  );
}