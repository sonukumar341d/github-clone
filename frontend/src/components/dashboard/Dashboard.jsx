import React, { useState, useEffect } from "react";
import "./dashboard.css";
import axios from "axios";
import RepoCard from "../repo/RepoCard";

const Dashboard = () => {
  const [repositories, setRepositories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestedRepositories, setSuggestedRepositories] = useState([]);
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    const fetchRepositories = async () => {
      try {
        const userId = localStorage.getItem("userId");

        const res = await axios.get("http://localhost:3002/repositories");

        // Sirf current user ki repositories
        const myRepositories = res.data.filter(
          (repo) => repo.owner?._id === userId,
        );

        setRepositories(myRepositories);
        setSearchResults(myRepositories);

        // Left sidebar me baaki repositories
        const suggested = res.data.filter((repo) => repo.owner?._id !== userId);

        setSuggestedRepositories(suggested);
      } catch (err) {
        console.log(err);
        alert("Failed to load repositories");
      }
    };

    fetchRepositories();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults(repositories);
    } else {
      const filtered = repositories.filter((repo) =>
        repo.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );

      setSearchResults(filtered);
    }
  }, [searchQuery, repositories]);

  return (
    <>
      <section id="dashboard">
        {/* Left Sidebar */}

        <aside className="left-sidebar">
          <h3>Suggested Repositories</h3>

          {suggestedRepositories.length === 0 ? (
            <p>No suggestions available.</p>
          ) : (
            suggestedRepositories.slice(0, 5).map((repo) => (
              <div className="suggest-card" key={repo._id}>
                <h4>{repo.name}</h4>
                <small>{repo.owner?.username}</small>
              </div>
            ))
          )}
        </aside>

        {/* Main Content */}

        <main className="main-content">
          <div className="main-header">
            <h2>Your Repositories</h2>

            <input
              className="search-input"
              type="text"
              value={searchQuery}
              placeholder="Search your repositories..."
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {searchResults.length > 0 ? (
            searchResults.map((repo) => (
              <RepoCard key={repo._id} repo={repo} showActions={false} />
            ))
          ) : (
            <div className="empty-state">
              <h3>No repositories found</h3>
              <p>Create your first repository.</p>
            </div>
          )}
        </main>

        {/* Right Sidebar */}

        <aside className="right-sidebar">
          <h3>Recent Activity</h3>

          <div className="activity-card">
            <p>🚀 Create new repository</p>
            <p>⭐ Star repositories</p>
            <p>👥 Follow developers</p>
            <p>📂 Manage projects</p>
          </div>
        </aside>
      </section>
    </>
  );
};

export default Dashboard;
