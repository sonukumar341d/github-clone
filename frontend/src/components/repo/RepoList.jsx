import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import RepoCard from "./RepoCard";
import "./repo.css";

const RepoList = () => {
  const [repositories, setRepositories] = useState([]);
  const [filteredRepositories, setFilteredRepositories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRepositories();
  }, []);

  useEffect(() => {
    if (searchQuery === "") {
      setFilteredRepositories(repositories);
    } else {
      const filtered = repositories.filter((repo) =>
        repo.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );

      setFilteredRepositories(filtered);
    }
  }, [searchQuery, repositories]);

  const getRepositories = async () => {
    try {
      const res = await axios.get("http://localhost:3002/repositories");

      setRepositories(res.data);
      setFilteredRepositories(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load repositories");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2 className="loading">Loading Repositories...</h2>;
  }

  return (
    <div className="repoListContainer">
      {/* <div className="repoListHeader">

        <h1>Repositories</h1>

        <Link to="/create">
          <button className="newRepoBtn">
            + New Repository
          </button>
        </Link>

      </div> */}

      <input
        type="text"
        className="searchRepo"
        placeholder="Search repositories..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      {filteredRepositories.length === 0 ? (
        <h3 className="noRepo">No Repository Found</h3>
      ) : (
        filteredRepositories.map((repo) => (
          <RepoCard key={repo._id} repo={repo} />
        ))
      )}
    </div>
  );
};

export default RepoList;
