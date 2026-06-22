import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./profile.css";
// import { UnderlineNav } from "@primer/react";
//import { BookIcon, RepoIcon } from "@primer/octicons-react";
import HeatMapProfile from "./HeatMap";
import { useAuth } from "../../authContext";

const Profile = () => {
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState({ username: "username" });
  const { setCurrentUser } = useAuth();

  useEffect(() => {
    const fetchUserDetails = async () => {
      const userId = localStorage.getItem("userId");

      if (userId) {
        try {
          const response = await axios.get(
            `http://localhost:3002/userProfile/${userId}`,
          );
          setUserDetails(response.data);
        } catch (err) {
          console.error("Cannot fetch user details: ", err);
        }
      }
    };
    fetchUserDetails();
  }, []);

  return (
    <>
      {/* <UnderlineNav aria-label="Repository">
        <UnderlineNav.Item
          aria-current="page"
          icon={BookIcon}
          sx={{
            backgroundColor: "transparent",
            color: "white",
            "&:hover": {
              textDecoration: "underline",
              color: "white",
            },
          }}
        >
          Overview
        </UnderlineNav.Item>

        <UnderlineNav.Item
          onClick={() => navigate("/repo")}
          icon={RepoIcon}
          sx={{
            backgroundColor: "transparent",
            color: "whitesmoke",
            "&:hover": {
              textDecoration: "underline",
              color: "white",
            },
          }}
        >
          Starred Repositories
        </UnderlineNav.Item>
      </UnderlineNav> */}

      <button
        onClick={() => {
          localStorage.removeItem("token");
          localStorage.removeItem("userId");
          setCurrentUser(null);

          window.location.href = "/auth";
        }}
        style={{ position: "fixed", bottom: "50px", right: "50px" }}
        id="logout"
      >
        Logout
      </button>

      <div className="profile-page-wrapper">
        {/* Left Sidebar */}

        <aside className="user-profile-section">
          <img className="profile-image" src="/sonu pic1.png" alt="Profile" />

          <div className="name">
            <h2>{userDetails.username}</h2>
            <p>@{userDetails.username}</p>
          </div>

          <button className="follow-btn">Follow</button>

          <div className="follower">
            <span>
              <strong>10</strong> Followers
            </span>
            <span>
              <strong>3</strong> Following
            </span>
          </div>
        </aside>

        {/* Right Section */}

        <main className="profile-content">
          <div className="profile-card">
            <h2>Recent Contributions</h2>

            <HeatMapProfile />
          </div>

          <div className="profile-card">
            <h2>Repositories</h2>

            <div className="repo-card-wrapper">
              <div className="repo">
                <h3 className="repo-name">GitHub Clone</h3>

                <p className="description">
                  Full Stack GitHub Clone built using React, Node.js, Express
                  and MongoDB.
                </p>
              </div>

              <div className="repo">
                <h3 className="repo-name">Weather App</h3>

                <p className="description">
                  Weather application using OpenWeather API.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Profile;
