import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import "./repo.css";

const RepoDetails = () => {
  const { id } = useParams();

  const [repo, setRepo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRepository();
  }, []);

  const getRepository = async () => {
    try {
      const res = await axios.get(`http://localhost:3002/repositories/${id}`);

      setRepo(res.data[0]);
    } catch (err) {
      console.log(err);
      alert("Repository not found");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <h2 className="loading">Loading Repository...</h2>;

  if (!repo) return <h2 className="loading">Repository Not Found</h2>;

  return (
    <div className="repoDetailsContainer">
      <div className="repoDetailsCard">
        <div className="repoTop">
          <h1>{repo.name}</h1>

          <span className={repo.visibility ? "public" : "private"}>
            {repo.visibility ? "Public" : "Private"}
          </span>
        </div>

        <p className="repoDesc">{repo.description || "No description"}</p>

        <hr />

        <div className="repoInfo">
          <p>
            <strong>Owner :</strong> {repo.owner?.username || repo.owner?.name}
          </p>

          <p>
            <strong>Files :</strong> {repo.content?.length}
          </p>

          <p>
            <strong>Issues :</strong> {repo.issues?.length}
          </p>

          <p>
            <strong>Created :</strong>{" "}
            {new Date(repo.createdAt).toLocaleDateString()}
          </p>

          <p>
            <strong>Last Updated :</strong>{" "}
            {new Date(repo.updatedAt).toLocaleDateString()}
          </p>
        </div>

        <hr />

        <h3>Repository Files</h3>

        <ul className="fileList">
          {repo.content && repo.content.length > 0 ? (
            repo.content.map((file, index) => <li key={index}>📄 {file}</li>)
          ) : (
            <p>No Files Found.</p>
          )}
        </ul>

        <hr />

        <div className="repoButtons">
          <Link to={`/repository/${repo._id}/edit`}>
            <button className="editBtn">Edit Repository</button>
          </Link>

          <Link to={`/repository/${repo._id}/delete`}>
            <button className="deleteBtn">Delete Repository</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RepoDetails;
