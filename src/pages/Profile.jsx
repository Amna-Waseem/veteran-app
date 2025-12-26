import React, { useState } from "react";
import "./Profile.css";

const Profile = () => {
  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    phone: "",
    rank: "",
    bio: "",
  });

  const [errors, setErrors] = useState({});
  const [avatar, setAvatar] = useState(null); // For profile picture

  // Handle input changes
  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  // Handle image upload
  const handleAvatarChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setAvatar(URL.createObjectURL(e.target.files[0]));
    }
  };

  // Validate form fields
  const validate = () => {
    let temp = {};
    temp.fullName = profile.fullName ? "" : "Full Name is required";
    temp.email = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(profile.email)
      ? ""
      : "Email is not valid";
    temp.phone =
      profile.phone.length >= 10 ? "" : "Enter a valid phone number";
    temp.rank = profile.rank ? "" : "Rank is required";
    setErrors(temp);
    return Object.values(temp).every((x) => x === "");
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Profile Updated Successfully!");
      // Call API to save profile if needed
    }
  };

  return (
    <div className="profile-wrapper">
      <div className="profile-card">
        {/* Profile Picture */}
        <div className="avatar-wrapper">
          <img
            src={avatar || "/default-avatar.png"} // Default avatar if none selected
            alt="Profile"
            className="avatar-preview"
          />
          <input
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
            className="avatar-input"
          />
        </div>

        <h2 className="profile-heading">Veteran Profile</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={profile.fullName}
            onChange={handleChange}
          />
          <div className="error">{errors.fullName}</div>

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={profile.email}
            onChange={handleChange}
          />
          <div className="error">{errors.email}</div>

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={profile.phone}
            onChange={handleChange}
          />
          <div className="error">{errors.phone}</div>

          <input
            type="text"
            name="rank"
            placeholder="Rank / Branch"
            value={profile.rank}
            onChange={handleChange}
          />
          <div className="error">{errors.rank}</div>

          <textarea
            name="bio"
            placeholder="Short Bio"
            value={profile.bio}
            onChange={handleChange}
          />

          <button type="submit" className="btn primary">
            Save Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
