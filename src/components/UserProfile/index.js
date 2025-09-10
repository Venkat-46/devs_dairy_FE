import React, { useState, useEffect } from "react";
import { CgProfile } from "react-icons/cg";
import "./index.css";
import Cookies from "js-cookie";
const Profile = () => {
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

  const userId = localStorage.getItem("userId");
  const token=Cookies.get("jwt_token");


  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`https://devs-dairy-be.vercel.app/users/${userId}`,
          {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    }
  }
        );
        const data = await res.json();
        if (res.ok) {
          setUser(data);
        }
      } catch (error) {
        console.error("Error fetching user details:", error);
      }
    };

    if (userId) fetchUser();
  }, [userId,token]);

  return (
    <div
      className="profile-container"
      onMouseEnter={() => setShowDropdown(true)}
      onMouseLeave={() => setShowDropdown(false)}
    >
      <div className="profile-avatar">
        <CgProfile />
      </div>

      {showDropdown && user && (
        <div className="profile-dropdown">
          <p><strong>ID:</strong> {user.id}</p>
          <p><strong>Name:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.role}</p>
        </div>
      )}
    </div>
  );
};

export default Profile;
