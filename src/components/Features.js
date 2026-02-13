import React from "react";

const Features = () => {
  return (
    <section id="features" className="features">
      <div className="container">
        <h2 className="section-title">Why Use GitExplore?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <i className="fas fa-search feature-icon"></i>
            <h3>Quick Search</h3>
            <p>
              Just type a GitHub username and get instant results with profile
              details.
            </p>
          </div>
          <div className="feature-card">
            <i className="fas fa-code-branch feature-icon"></i>
            <h3>Latest Repos</h3>
            <p>
              View the most recently updated repositories with stats like stars
              and forks.
            </p>
          </div>
          <div className="feature-card">
            <i className="fas fa-mobile-alt feature-icon"></i>
            <h3>Fully Responsive</h3>
            <p>Works perfectly on all devices – from desktop to mobile.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
