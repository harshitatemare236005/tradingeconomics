//import React from 'react';
import './FrontPage.css';

const FrontPage = () => {
  return (
    <div>
      <div className="hero">
        <h2>Welcome to Trading Economics Dashboard</h2>
        <p>Explore economic indicators and compare countries with real-time data.</p>

        <div className="cta-buttons">

          <a 
            href="https://github.com/harshitatemare236005" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="button github-btn"
          >
            🧠 GitHub
          </a>

          <a 
            href="https://www.linkedin.com/in/temareharshitaaa2" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="button linkedin-btn"
          >
            💼 LinkedIn
          </a>
        </div>
      </div>

      <div className="blogs">
        <h3>Why I Admire Trading Economics</h3>

        <article>
          <h4>Data-Driven Decisions</h4>
          <p>
            Trading Economics empowers users with macroeconomic insights that help governments, analysts, and investors make evidence-based decisions.
          </p>
        </article>

        <article>
          <h4>Clean APIs & Developer Friendly</h4>
          <p>
            Their API is developer-friendly, allowing easy integration with backend and frontend tools. It helped me build this dashboard with confidence.
          </p>
        </article>

        <article>
          <h4>Global Relevance</h4>
          <p>
            The ability to compare data from almost every country in the world makes TE a truly global product. I appreciate how accessible and open the platform is.
          </p>
        </article>
      </div>

      <footer className="footer">
        Developed by Harshita Temare | 📧 temareharshita112@gmail.com
      </footer>
    </div>
  );
};

export default FrontPage;
