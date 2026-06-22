import React, { useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import "./repo.css";

const DeleteRepo = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const repository = location.state?.repository;

  const [repoName, setRepoName] = useState("");
  const [loading, setLoading] = useState(false);

  // Agar repository nahi mili to crash na ho
  if (!repository) {
    return <h2>Repository not found.</h2>;
  }

  const handleDelete = async () => {
    if (repoName !== repository.name) {
      alert("Repository name does not match.");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.delete(
        `http://localhost:3002/repositories/${repository._id}`,
      );

      alert(res.data.message);
      navigate("/");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Unable to delete repository.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="deleteRepoContainer">
      <div className="deleteRepoCard">
        <h2>Delete Repository</h2>

        <p className="warning">This action cannot be undone.</p>

        <p>
          Please type <strong>{repository.name}</strong> to confirm.
        </p>

        <input
          type="text"
          placeholder="Repository Name"
          value={repoName}
          onChange={(e) => setRepoName(e.target.value)}
        />

        <div className="deleteButtons">
          <button className="cancelBtn" onClick={() => navigate(-1)}>
            Cancel
          </button>

          <button
            className="deleteBtn"
            onClick={handleDelete}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Delete Repository"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteRepo;
