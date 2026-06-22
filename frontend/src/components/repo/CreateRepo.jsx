import React, { useState } from "react";
import axios from "axios";
import "./repo.css";

const CreateRepo = () => {
  const [repo, setRepo] = useState({
    name: "",
    description: "",
    visibility: true,
    readme: true,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setRepo({
      ...repo,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const owner = localStorage.getItem("userId");

      const body = {
        owner,
        name: repo.name,
        description: repo.description,
        visibility: repo.visibility,
        content: repo.readme ? ["README.md"] : [],
        issues: [],
      };

      const res = await axios.post("http://localhost:3002/repositories", body);

      alert(res.data.message);

      setRepo({
        name: "",
        description: "",
        visibility: true,
        readme: true,
      });
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.error || "Repository creation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-page">
      <div className="create-wrapper">
        <h1>Create a new repository</h1>

        <p className="subtitle">
          A repository contains all your project files, revision history and
          collaboration tools.
        </p>

        <form onSubmit={handleSubmit} className="repo-form">
          {/* Owner */}

          <div className="form-group">
            <label>Owner</label>

            <div className="owner-box">
              <img src="\public\sonu pic1.png" alt="profile" />

              <span>sonukumar341d</span>
            </div>
          </div>

          {/* Repository Name */}

          <div className="form-group">
            <label>
              Repository name <span>*</span>
            </label>

            <input
              type="text"
              name="name"
              value={repo.name}
              onChange={handleChange}
              placeholder="my-awesome-project"
              required
            />
          </div>

          {/* Description */}

          <div className="form-group">
            <label>Description (optional)</label>

            <textarea
              rows="4"
              name="description"
              value={repo.description}
              onChange={handleChange}
              placeholder="Tell everyone what this repository is about..."
            />
          </div>

          {/* Visibility */}

          <div className="form-group">
            <label>Visibility</label>

            <div className="visibility-card">
              <label className="visibility-option">
                <input
                  type="radio"
                  checked={repo.visibility}
                  onChange={() =>
                    setRepo({
                      ...repo,
                      visibility: true,
                    })
                  }
                />

                <div>
                  <strong>🌍 Public</strong>
                  <p>Anyone on the internet can see this repository.</p>
                </div>
              </label>

              <label className="visibility-option">
                <input
                  type="radio"
                  checked={!repo.visibility}
                  onChange={() =>
                    setRepo({
                      ...repo,
                      visibility: false,
                    })
                  }
                />

                <div>
                  <strong>🔒 Private</strong>
                  <p>Only you can access this repository.</p>
                </div>
              </label>
            </div>
          </div>

          {/* README */}

          <div className="readme-box">
            <label>
              <input
                type="checkbox"
                name="readme"
                checked={repo.readme}
                onChange={handleChange}
              />
              Add a README file
            </label>

            <small>
              This will create a README.md file when the repository is created.
            </small>
          </div>

          <button type="submit" className="create-btn" disabled={loading}>
            {loading ? "Creating Repository..." : "Create Repository"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateRepo;
