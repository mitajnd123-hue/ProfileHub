import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect } from "react";

export default function Dashboard() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!isAuthenticated) {
    return null;
  }

  const stats = [
    { 
      icon: "👥", 
      label: "Total Connections", 
      value: "1,234", 
      trend: "+12%", 
      trendUp: true,
      color: "#3b82f6",
      bgGradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    { 
      icon: "❤️", 
      label: "Total Likes", 
      value: "5,678", 
      trend: "+24%", 
      trendUp: true,
      color: "#ef4444",
      bgGradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    { 
      icon: "✔️", 
      label: "Following", 
      value: "89", 
      trend: "+8%", 
      trendUp: true,
      color: "#10b981",
      bgGradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    },
    { 
      icon: "📈", 
      label: "Engagement Rate", 
      value: "94%", 
      trend: "+5%", 
      trendUp: true,
      color: "#f59e0b",
      bgGradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
    },
  ];

  const recentActivity = [
    { action: "started following you", user: "John Doe", time: "2 min ago", avatar: "1", type: "follow" },
    { action: "liked your profile", user: "Jane Smith", time: "15 min ago", avatar: "2", type: "like" },
    { action: "commented on your post", user: "Mike Johnson", time: "1 hour ago", avatar: "3", type: "comment" },
    { action: "shared your profile", user: "Sarah Williams", time: "2 hours ago", avatar: "4", type: "share" },
    { action: "mentioned you", user: "David Brown", time: "3 hours ago", avatar: "5", type: "mention" },
  ];

  const quickLinks = [
    { icon: "👥", label: "View All Profiles", link: "/profiles", color: "#3b82f6", desc: "Browse users" },
    { icon: "🏠", label: "Home", link: "/", color: "#10b981", desc: "Back to home" },
    { icon: "ℹ️", label: "About", link: "/about", color: "#8b5cf6", desc: "Learn more" },
  ];

  return (
    <div style={styles.container}>
      {/* Hero Header */}
      <div style={styles.heroSection}>
        <div style={styles.heroContent}>
          <div>
            <h1 style={styles.heroTitle} className="dashboard-hero-title">
              Welcome Back, <span style={styles.userName}>{user?.name || user?.email.split('@')[0]}</span>! 👋
            </h1>
            <p style={styles.heroSubtitle}>Here's your activity overview for today</p>
          </div>
          <div style={styles.headerActions}>
            <Link to="/profiles" style={styles.primaryButton}>
              <span>👥</span> View All Profiles
            </Link>
            <button onClick={handleLogout} style={styles.logoutButton}>
              <span>🚪</span> Logout
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={styles.statsContainer}>
        <div style={styles.statsGrid} className="dashboard-stats-grid">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              style={styles.statCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow = "0 12px 24px rgba(0, 0, 0, 0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.08)";
              }}
            >
              <div style={styles.statCardHeader}>
                <div style={{...styles.statIconWrapper, background: stat.bgGradient}}>
                  <span style={styles.statIconText}>{stat.icon}</span>
                </div>
                <span style={{
                  ...styles.trendBadge, 
                  backgroundColor: stat.trendUp ? "#d1fae5" : "#fee2e2",
                  color: stat.trendUp ? "#065f46" : "#991b1b"
                }}>
                  {stat.trendUp ? "↑" : "↓"} {stat.trend}
                </span>
              </div>
              <div style={styles.statCardBody}>
                <p style={styles.statLabel}>{stat.label}</p>
                <h2 style={styles.statValue}>{stat.value}</h2>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Two Column Layout */}
      <div style={styles.mainContent} className="dashboard-main-content">
        {/* Recent Activity */}
        <div style={styles.leftColumn}>
          <div style={styles.sectionCard}>
            <div style={styles.cardHeader}>
              <h2 style={styles.sectionTitle}>
                <span style={styles.sectionIcon}>🔔</span>
                Recent Activity
              </h2>
              <Link to="/profiles" style={styles.viewAllLink}>View All →</Link>
            </div>
            <div style={styles.activityList}>
              {recentActivity.map((activity, index) => (
                <div 
                  key={index} 
                  style={styles.activityItem}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#f9fafb";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  <img 
                    src={`https://i.pravatar.cc/40?img=${activity.avatar}`}
                    alt={activity.user}
                    style={styles.activityAvatar}
                  />
                  <div style={styles.activityContent}>
                    <p style={styles.activityText}>
                      <strong style={styles.activityUser}>{activity.user}</strong>
                      {" "}{activity.action}
                    </p>
                    <p style={styles.activityTime}>{activity.time}</p>
                  </div>
                  <span style={styles.activityDot}></span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div style={styles.rightColumn}>
          {/* Quick Navigation */}
          <div style={styles.sectionCard}>
            <div style={styles.cardHeader}>
              <h2 style={styles.sectionTitle}>
                <span style={styles.sectionIcon}>🚀</span>
                Quick Navigation
              </h2>
            </div>
            <div style={styles.quickLinksGrid}>
              {quickLinks.map((link, index) => (
                <Link 
                  key={index} 
                  to={link.link} 
                  style={styles.quickLinkCard}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateX(8px)";
                    e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateX(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <span style={{...styles.quickLinkIcon, color: link.color}}>{link.icon}</span>
                  <div>
                    <p style={styles.quickLinkLabel}>{link.label}</p>
                    <p style={styles.quickLinkDesc}>{link.desc}</p>
                  </div>
                  <span style={styles.quickLinkArrow}>→</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div style={styles.sectionCard}>
            <div style={styles.cardHeader}>
              <h2 style={styles.sectionTitle}>
                <span style={styles.sectionIcon}>⚡</span>
                Quick Actions
              </h2>
            </div>
            <div style={styles.actionButtonsGrid}>
              <button 
                style={styles.quickActionButton}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#f3f4f6";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "white";
                }}
              >
                <span style={styles.actionButtonIcon}>✏️</span>
                Edit Profile
              </button>
              <button 
                style={styles.quickActionButton}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#f3f4f6";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "white";
                }}
              >
                <span style={styles.actionButtonIcon}>⚙️</span>
                Settings
              </button>
              <button 
                style={styles.quickActionButton}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#f3f4f6";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "white";
                }}
              >
                <span style={styles.actionButtonIcon}>📧</span>
                Messages
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f8fafc",
    paddingBottom: "60px",
  },
  heroSection: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "48px 24px",
    marginBottom: "32px",
  },
  heroContent: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "24px",
  },
  heroTitle: {
    fontSize: "36px",
    fontWeight: "800",
    color: "white",
    margin: "0 0 8px 0",
    textShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
  },
  userName: {
    color: "#fef3c7",
  },
  heroSubtitle: {
    fontSize: "18px",
    color: "rgba(255, 255, 255, 0.9)",
    margin: 0,
  },
  headerActions: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
    flexWrap: "wrap",
  },
  primaryButton: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: "#667eea",
    backgroundColor: "white",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "600",
    padding: "12px 24px",
    borderRadius: "10px",
    transition: "all 0.3s",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
  },
  logoutButton: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: "white",
    backgroundColor: "rgba(239, 68, 68, 0.9)",
    border: "2px solid rgba(255, 255, 255, 0.3)",
    fontSize: "16px",
    fontWeight: "600",
    padding: "12px 24px",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "all 0.3s",
  },
  statsContainer: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 24px",
    marginBottom: "40px",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "24px",
  },
  statCard: {
    backgroundColor: "white",
    borderRadius: "16px",
    padding: "24px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
    transition: "all 0.3s ease",
    cursor: "pointer",
    border: "1px solid #f1f5f9",
  },
  statCardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
  },
  statIconWrapper: {
    width: "56px",
    height: "56px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
  },
  statIconText: {
    fontSize: "28px",
    filter: "brightness(0) invert(1)",
  },
  trendBadge: {
    fontSize: "12px",
    fontWeight: "700",
    padding: "4px 10px",
    borderRadius: "20px",
  },
  statCardBody: {
    marginTop: "12px",
  },
  statLabel: {
    fontSize: "14px",
    color: "#64748b",
    margin: "0 0 8px 0",
    fontWeight: "500",
  },
  statValue: {
    fontSize: "32px",
    fontWeight: "800",
    color: "#1e293b",
    margin: 0,
  },
  mainContent: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 24px",
    display: "grid",
    gridTemplateColumns: "1fr 380px",
    gap: "24px",
  },
  "@media (max-width: 968px)": {
    mainContent: {
      gridTemplateColumns: "1fr",
    },
  },
  leftColumn: {
    minWidth: 0,
  },
  rightColumn: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  sectionCard: {
    backgroundColor: "white",
    borderRadius: "16px",
    padding: "28px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.06)",
    border: "1px solid #f1f5f9",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
    paddingBottom: "16px",
    borderBottom: "2px solid #f1f5f9",
  },
  sectionTitle: {
    fontSize: "20px",
    fontWeight: "700",
    color: "#1e293b",
    margin: 0,
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  sectionIcon: {
    fontSize: "24px",
  },
  viewAllLink: {
    color: "#3b82f6",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "600",
    transition: "all 0.2s",
  },
  activityList: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  activityItem: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    padding: "16px",
    borderRadius: "12px",
    transition: "all 0.2s",
    position: "relative",
  },
  activityAvatar: {
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    border: "3px solid #f1f5f9",
    objectFit: "cover",
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    fontSize: "15px",
    color: "#334155",
    margin: "0 0 4px 0",
    lineHeight: "1.4",
  },
  activityUser: {
    color: "#1e293b",
    fontWeight: "600",
  },
  activityTime: {
    fontSize: "13px",
    color: "#94a3b8",
    margin: 0,
  },
  activityDot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    backgroundColor: "#3b82f6",
  },
  quickLinksGrid: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  quickLinkCard: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    padding: "16px",
    borderRadius: "12px",
    textDecoration: "none",
    backgroundColor: "#f8fafc",
    border: "1px solid #e2e8f0",
    transition: "all 0.3s",
  },
  quickLinkIcon: {
    fontSize: "32px",
  },
  quickLinkLabel: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#1e293b",
    margin: "0 0 4px 0",
  },
  quickLinkDesc: {
    fontSize: "13px",
    color: "#64748b",
    margin: 0,
  },
  quickLinkArrow: {
    fontSize: "20px",
    color: "#cbd5e1",
    marginLeft: "auto",
  },
  actionButtonsGrid: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  quickActionButton: {
    backgroundColor: "white",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    padding: "14px 18px",
    fontSize: "15px",
    fontWeight: "600",
    color: "#334155",
    cursor: "pointer",
    transition: "all 0.2s",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    textAlign: "left",
  },
  actionButtonIcon: {
    fontSize: "20px",
  },
};