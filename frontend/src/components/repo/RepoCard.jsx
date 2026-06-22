import React from "react";
import { Link } from "react-router-dom";
import "./repo.css";

const RepoCard = ({ repo, showActions = true }) => {
  return (
    <div className="repoCard">
      <div className="repoHeader">
        <Link className="repoName" to={`/repository/${repo._id}`}>
          {repo.name}
        </Link>

        <span className={repo.visibility ? "public" : "private"}>
          {repo.visibility ? "Public" : "Private"}
        </span>
      </div>

      <p className="repoDescription">{repo.description || "No description"}</p>

      <div className="repoFooter">
        <span>👤 {repo.owner?.username || repo.owner?.name || "Unknown"}</span>

        <span>🐞 {repo.issues?.length || 0} Issues</span>

        <span>📁 {repo.content?.length || 0} Files</span>
      </div>

      {showActions && (
        <div className="repoActions">
          <Link to={`/repository/${repo._id}`}>
            <button className="viewBtn">View</button>
          </Link>

          <Link to={`/repository/${repo._id}/edit`}>
            <button className="editBtn">Edit</button>
          </Link>

          <Link
            to={`/repository/${repo._id}/delete`}
            state={{ repository: repo }}
          >
            <button className="deleteBtn">Delete</button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default RepoCard;
