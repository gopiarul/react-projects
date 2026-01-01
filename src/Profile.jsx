import React, { useEffect, useState } from "react";
import axios from "axios";

function Profile() {

  const [profile, setProfile] = useState(null);
  const [followers, setFollowers] = useState([]);

  useEffect(() => {
    // Get profile
    axios.get("http://localhost:3000/profile")
      .then(res => setProfile(res.data))
      .catch(err => console.log(err));

    // Get followers
    axios.get("http://localhost:3000/followers")
      .then(res => setFollowers(res.data))
      .catch(err => console.log(err));

  }, []);

  // Handle input change
  const handleOnChange = (e) => {
    setProfile(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // Update profile
  const handleUpdate = () => {
    axios.post("http://localhost:3000/profile", profile)
      .then(() => alert("Profile Updated"))
      .catch(err => console.log(err));
  };

  return (
    <div className="m-5">

      {/* Profile Section */}
      {profile ? (
        <div>
          <img
            className="rounded-circle"
            src={profile.image}
            alt="Profile"
            width="120"
          />

          <h5>{profile.username}</h5>

          <input
            type="text"
            name="username"
            value={profile.username}
            className="form-control m-4"
            onChange={handleOnChange}
          />

          <input
            type="text"
            name="image"
            value={profile.image}
            className="form-control m-4"
            onChange={handleOnChange}
          />

          <button className="btn btn-primary my-4" onClick={handleUpdate}>
            Update
          </button>
        </div>
      ) : (
        <div>Loading profile...</div>
      )}

      {/* Followers Section */}
      <hr />

      {followers.length > 0 ? (
        followers.map(follower => (
          <div key={follower.id}>
            {follower.username}
          </div>
        ))
      ) : (
        <div>Loading followers...</div>
      )}

    </div>
  );
}

export default Profile;
