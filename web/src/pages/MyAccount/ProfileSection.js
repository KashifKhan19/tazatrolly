import React from 'react';

const ProfileSection = ({ userInfo, handleInputChange, saveUserInfo, toggleEditing, editing }) => {
 console.log("userInfo",userInfo)
  return (
    <section id="profile" className="profile-section">
      <h2>Profile Information</h2>
      {editing ? (
        <div>
          <input
            type="text"
            name="name"
            value={userInfo.name || ''}
            onChange={handleInputChange}
            placeholder="Name"
          />
          <input
            type="email"
            name="email"
            value={userInfo.email || ''}
            onChange={handleInputChange}
            placeholder="Email"
          />
          <input
            type="tel"
            name="phone"
            value={userInfo.phone || ''}
            onChange={handleInputChange}
            placeholder="Phone"
          />
          <button onClick={saveUserInfo}>Save</button>
        </div>
      ) : (
        <div>
          <p>Name: {userInfo.name}</p>
          <p>Email: {userInfo.email}</p>
          <p>Phone: {userInfo.phone}</p>
          <button onClick={toggleEditing}>Edit</button>
        </div>
      )}
    </section>
  );
};

export default ProfileSection;
