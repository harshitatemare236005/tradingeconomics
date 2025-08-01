import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Comparison.css';

function Comparison() {
  const [groupedData, setGroupedData] = useState([]);
  const countries = ['Mexico', 'Sweden', 'New Zealand', 'Thailand'];

  useEffect(() => {
  axios.get('http://localhost:5000/api/indicators')
    .then(res => {
      const data = res.data;
      const categoryMap = {};

      data.forEach((item) => {
        const { Country, Category, LatestValue } = item;
        if (!categoryMap[Category]) categoryMap[Category] = {};
        categoryMap[Category][Country] = parseFloat(LatestValue);
      });

      const tableData = Object.entries(categoryMap).map(([category, values]) => ({
        category,
        values,
      }));

      setGroupedData(tableData);
    })
    .catch(err => console.error('API Error:', err));
}, []);


  const getBestCountry = (values) => {
    // Filter out nulls
    const entries = Object.entries(values).filter(([_, v]) => v != null);
    if (entries.length === 0) return null;

    // Find max (default behavior: higher is better)
    return entries.reduce((best, curr) => (curr[1] > best[1] ? curr : best))[0];
  };

  const getWorstCountry = (values) => {
  return Object.entries(values)
    .filter(([_, v]) => v != null && !isNaN(v))
    .reduce((worst, curr) => (curr[1] < worst[1] ? curr : worst))[0];
};


  return (
    <div>
      <h2>Economic Indicator Comparison</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Category</th>
            {countries.map(c => <th key={c}>{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {groupedData.map((item, idx) => {
            const bestCountry = getBestCountry(item.values);
            const worstCountry = getWorstCountry(item.values);
            return (
              <tr key={idx}>
                <td>{item.category}</td>
                {countries.map(c => (
                  <td key={c}>
                    {item.values[c] ?? 'N/A'}
                    {bestCountry === c ? ' 🟢↑' : ''}
                    {worstCountry === c && <span className="red"> ↓</span>}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default Comparison;


