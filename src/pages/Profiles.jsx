import { useEffect, useState } from "react";
import ProfileCard from "../components/ProfileCard";

export default function Profiles() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.loader}></div>
        <p style={styles.loadingText}>Loading profiles...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>✨ Discover Profiles</h1>
        <p style={styles.subtitle}>Connect with amazing people from around the world</p>
        <p style={styles.profileCount}>{users.length} Profiles Available</p>
      </div>
      
      <div style={styles.profilesGrid}>
        {users.map(user => (
          <ProfileCard
            key={user.id}
            name={user.name}
            bio={user.email}
            photo={`https://i.pravatar.cc/150?img=${user.id}`}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f5f7fa",
    padding: "40px 20px",
  },
  header: {
    textAlign: "center",
    marginBottom: "40px",
  },
  title: {
    fontSize: "36px",
    fontWeight: "700",
    color: "#1a202c",
    margin: "0 0 12px 0",
  },
  subtitle: {
    fontSize: "18px",
    color: "#718096",
    margin: 0,
  },
  profileCount: {
    fontSize: "16px",
    color: "#3b82f6",
    fontWeight: "600",
    marginTop: "8px",
  },
  profilesGrid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "20px",
    maxWidth: "1400px",
    margin: "0 auto",
  },
  loadingContainer: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f7fa",
  },
  loader: {
    border: "4px solid #e2e8f0",
    borderTop: "4px solid #3b82f6",
    borderRadius: "50%",
    width: "50px",
    height: "50px",
    animation: "spin 1s linear infinite",
  },
  loadingText: {
    marginTop: "20px",
    fontSize: "18px",
    color: "#718096",
    fontWeight: "500",
  },
};