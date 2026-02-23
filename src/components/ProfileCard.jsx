import { useState, useEffect } from "react";

export default function ProfileCard({ name, photo, bio }) {
  const [likes, setLikes] = useState(0);
  const [following, setFollowing] = useState(false);
  const [editBio, setEditBio] = useState(bio);
  const [currentPhoto, setCurrentPhoto] = useState(photo);

  useEffect(() => {
    const savedLikes = localStorage.getItem(name);
    if (savedLikes) setLikes(Number(savedLikes));
  }, [name]);

  useEffect(() => {
    localStorage.setItem(name, likes);
  }, [likes, name]);

  const cardStyle = {
    background: "white",
    borderRadius: "20px",
    padding: "30px 25px",
    width: "280px",
    textAlign: "center",
    margin: "15px",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  };

  const imageStyle = {
    borderRadius: "50%",
    border: "4px solid #667eea",
    marginBottom: "15px",
    objectFit: "cover"
  };

  const nameStyle = {
    fontSize: "24px",
    fontWeight: "600",
    margin: "10px 0",
    color: "#333"
  };

  const fileInputStyle = {
    fontSize: "11px",
    marginBottom: "15px",
    padding: "8px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    width: "100%",
    cursor: "pointer",
    backgroundColor: "#f9f9f9"
  };

  const bioInputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "8px",
    borderRadius: "10px",
    border: "1px solid #e0e0e0",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    transition: "border 0.3s ease"
  };

  const bioTextStyle = {
    fontSize: "14px",
    color: "#666",
    marginBottom: "15px",
    minHeight: "40px",
    fontStyle: editBio ? "normal" : "italic"
  };

  const likesStyle = {
    fontSize: "16px",
    fontWeight: "500",
    color: "#555",
    marginBottom: "12px"
  };

  const likeButtonStyle = {
    backgroundColor: following ? "#667eea" : "#f0f0f0",
    color: following ? "white" : "#333",
    border: "none",
    borderRadius: "12px",
    padding: "10px 20px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    width: "100%",
    marginBottom: "10px"
  };

  const followButtonStyle = {
    background: following 
      ? "linear-gradient(135deg, #667eea, #764ba2)" 
      : "white",
    color: following ? "white" : "#667eea",
    border: following ? "none" : "2px solid #667eea",
    borderRadius: "12px",
    padding: "10px 20px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    width: "100%"
  };

  return (
    <div 
      style={cardStyle}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 15px 40px rgba(0, 0, 0, 0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.15)";
      }}
    >
      <img 
        src={currentPhoto} 
        alt={name} 
        width="100" 
        height="100"
        style={imageStyle} 
      />
      <h3 style={nameStyle}>{name}</h3>

      <input
        type="file"
        onChange={(e) => {
          if (e.target.files[0]) {
            setCurrentPhoto(URL.createObjectURL(e.target.files[0]));
          }
        }}
        style={fileInputStyle}
        accept="image/*"
      />

      <input
        value={editBio}
        onChange={(e) => setEditBio(e.target.value)}
        style={bioInputStyle}
        placeholder="Write your bio..."
        onFocus={(e) => e.target.style.border = "1px solid #667eea"}
        onBlur={(e) => e.target.style.border = "1px solid #e0e0e0"}
      />
      <p style={bioTextStyle}>{editBio || "No bio yet"}</p>

      <p style={likesStyle}>❤️ {likes} Likes</p>
      <button 
        onClick={() => setLikes(likes + 1)}
        style={likeButtonStyle}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = following ? "#5568d3" : "#e0e0e0";
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = following ? "#667eea" : "#f0f0f0";
        }}
      >
        ❤️ Like
      </button>

      <button 
        onClick={() => setFollowing(!following)}
        style={followButtonStyle}
        onMouseEnter={(e) => {
          e.target.style.transform = "scale(1.02)";
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = "scale(1)";
        }}
      >
        {following ? "✓ Following" : "+ Follow"}
      </button>
    </div>
  );
}