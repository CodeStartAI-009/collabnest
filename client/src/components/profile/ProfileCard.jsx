import React from "react";
import "../../styles/ProfileCard.css";

const ProfileCard = ({ user }) => {
  return (
    <div className="profile-card">
      <div className="flex items-center space-x-4">
        <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center">
          <span className="text-lg font-bold text-gray-700">
            {user?.fullname ? user.username[0].toUpperCase() : ""}
          </span>
        </div>
        <div>
          <h2>{user?.fullName || user?.username || "User"}</h2>
          <p>{user?.email || "guest@email.com"}</p>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
