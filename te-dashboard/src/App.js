import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import IndicatorTable from './components/IndicatorTable';
import ComparisonTable from './components/ComparisonTable';
import FrontPage from './frontpage/FrontPage';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <h1>Trading Economics</h1>
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/indicators">Indicators</Link>
            <Link to="/comparison">Comparison</Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<FrontPage />} />
          <Route path="/indicators" element={<IndicatorTable />} />
          <Route path="/comparison" element={<ComparisonTable />} />
          <Route path="*" element={<h2 style={{ padding: '20px' }}>404 - Page Not Found</h2>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
