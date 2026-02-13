import React, { useState } from "react";

const Explorer = ({ fetchUserData, userData, repos, loading, error }) => {
  const [username, setUsername] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (username.trim()) {
      fetchUserData(username.trim());
    }
  };

  return (
    <section id="explorer" className="explorer">
      <div className="container">
        <h2 className="section-title">GitHub User Explorer</h2>
        <form className="search-box" onSubmit={handleSearch}>
          <input
            type="text"
            id="searchInput"
            placeholder="e.g., octocat"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button type="submit" id="searchBtn">
            <i className="fas fa-search"></i> Search
          </button>
        </form>

        {loading && <div className="loading">Loading...</div>}
        {error && <div className="error">{error}</div>}

        {userData && (
          <div className="user-card">
            <img
              src={userData.avatar_url}
              alt={userData.login}
              className="user-avatar"
            />
            <div className="user-info">
              <h2>{userData.name || userData.login}</h2>
              <p>
                <i className="fas fa-user"></i> {userData.login}
              </p>
              {userData.bio && (
                <p>
                  <i className="fas fa-quote-right"></i> {userData.bio}
                </p>
              )}
              <p>
                <i className="fas fa-map-marker-alt"></i>{" "}
                {userData.location || "Not specified"}
              </p>
              <p>
                <i className="fas fa-users"></i> Followers: {userData.followers}{" "}
                · Following: {userData.following}
              </p>
              <p>
                <i className="fas fa-code-branch"></i> Public Repos:{" "}
                {userData.public_repos}
              </p>
            </div>
          </div>
        )}

        {repos.length > 0 && (
          <div className="repos">
            <h3>Latest Repositories</h3>
            <div className="repo-list">
              {repos.map((repo) => (
                <div key={repo.id} className="repo-card">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {repo.name}
                  </a>
                  <p>{repo.description || "No description"}</p>
                  <div className="repo-stats">
                    <span>
                      <i className="fas fa-star"></i> {repo.stargazers_count}
                    </span>
                    <span>
                      <i className="fas fa-code-branch"></i> {repo.forks_count}
                    </span>
                    <span>
                      <i
                        className="fas fa-circle"
                        style={{ color: repo.language ? "#f1e05a" : "#ccc" }}
                      ></i>
                      {repo.language || "N/A"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Explorer;
