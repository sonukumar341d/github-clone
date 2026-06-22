import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "./repo.css";

const EditRepo = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [repo, setRepo] = useState({
    description: "",
    content: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchRepository();
  }, []);

  const fetchRepository = async () => {
    try {
      const res = await axios.get(`http://localhost:3000/repositories/${id}`);

      const repository = res.data[0];

      setRepo({
        description: repository.description || "",
        content: "",
      });
    } catch (err) {
      console.log(err);
      alert("Failed to fetch repository");
    }
  };

  const handleChange = (e) => {
    setRepo({
      ...repo,
      [e.target.name]: e.target.value,
    });
  };

  const updateRepository = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.put(`http://localhost:3002/repositories/${id}`, {
        description: repo.description,
        content: repo.content,
      });

      alert(res.data.message);

      navigate("/");
    } catch (err) {
      console.log(err);

      alert(err.response?.data?.error || "Repository update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="editRepoContainer">
      <div className="editRepoCard">
        <h2>Edit Repository</h2>

        <form onSubmit={updateRepository}>
          <div className="formGroup">
            <label>Description</label>

            <textarea
              name="description"
              value={repo.description}
              onChange={handleChange}
              rows="4"
            />
          </div>

          <div className="formGroup">
            <label>Add New File / Content</label>

            <input
              type="text"
              name="content"
              placeholder="README.md"
              value={repo.content}
              onChange={handleChange}
            />
          </div>

          <button className="saveBtn" disabled={loading}>
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditRepo;
