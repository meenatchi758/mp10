import React from "react";
import "./ProfileCard.css";

const ProfileCard = ({ name, age, location }) => {
  // Inline CSS styles
  const inlineStyles = {
    border: "2px solid #4CAF50",
    padding: "10px",
    borderRadius: "8px",
    marginTop: "10px",
    backgroundColor: "#eafbea"
  };

  return (
    <div className="profile-card">
      <h2 className="profile-name">{name}</h2>
      <p className="profile-age">Age: {age}</p>
      <p className="profile-location">Location: {location}</p>

      {/* Inline styled extra section */}
      <div style={inlineStyles}>
        <p>This box is styled with inline CSS</p>
      </div>
    </div>
  );
};

export default ProfileCard;
