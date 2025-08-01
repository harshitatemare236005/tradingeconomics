import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './IndicatorTable.css'

const IndicatorTable = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/indicators')
      .then(res => {
        console.log(' Response from backend:'); // ✅ print here
        setData(res.data);  // Store it in state if needed
      })
      .catch(err => console.error('API Error:', err));
  }, []);
  
  return (
    <div style={{ padding: '20px' }}>
      <h2>Economic Indicators</h2>
      <table border="1" cellPadding="8" style={{ width: '100%', background: '#1e1e1e', color: 'white' }}>
        <thead>
          <tr>
            <th>Country</th>
            <th>Category</th>
            <th>Latest Value</th>
            <th>Unit</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
          <tr key={index}>
            <td>{item.Country}</td>
            <td>{item.Category}</td>
            <td>{item.LatestValue}</td>
            <td>{item.Unit}</td>
            <td>{new Date(item.LatestValueDate).toLocaleDateString()}</td>
          </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default IndicatorTable;
