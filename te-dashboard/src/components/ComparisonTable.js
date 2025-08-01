import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Comparison from './Comparison.js'; // ✅ Import your new file
import './ComparisonTable.css'

const ComparisonTable = () => {
  const [data, setData] = useState([]);
  const [country1, setCountry1] = useState('');
  const [country2, setCountry2] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const [showAllCountries, setShowAllCountries] = useState(false); // ✅ New toggle state

  useEffect(() => {
    axios.get('http://localhost:5000/api/indicators')
      .then(res => setData(res.data))
      .catch(err => console.error('API Error:', err));
  }, []);

  useEffect(() => {
    if (country1 && country2 && !showAllCountries) {
      const c1Data = data.filter(item => item.Country === country1);
      const c2Data = data.filter(item => item.Country === country2);

      const comparison = c1Data.map(item1 => {
        const item2 = c2Data.find(i => i.Category === item1.Category);
        if (!item2) return null;

        return {
          category: item1.Category,
          value1: parseFloat(item1.LatestValue),
          unit1: item1.Unit,
          value2: parseFloat(item2.LatestValue),
          unit2: item2.Unit,
        };
      }).filter(Boolean);

      setFilteredData(comparison);
    }
  }, [country1, country2, data, showAllCountries]);

  const countryList = [...new Set(data.map(item => item.Country))];

  return (
    <div style={{ padding: '20px', backgroundColor: '#1e1e1e', color: 'white' }}>
      <h2>Country Comparison</h2>

      {/* ✅ Button to show All Countries Table */}
      <button onClick={() => setShowAllCountries(prev => !prev)}>
        {showAllCountries ? 'Compare Two Countries' : 'Show All Countries'}
      </button>

      {/* ✅ Show All Countries Table if toggled */}
      {showAllCountries ? (
        <Comparison />
      ) : (
        <>
          <div style={{ marginTop: '20px' }}>
            <select value={country1} onChange={e => setCountry1(e.target.value)}>
              <option value="">Select Country 1</option>
              {countryList.map((c, i) => <option key={i} value={c}>{c}</option>)}
            </select>

            <select value={country2} onChange={e => setCountry2(e.target.value)}>
              <option value="">Select Country 2</option>
              {countryList.map((c, i) => <option key={i} value={c}>{c}</option>)}
            </select>
          </div>

          {filteredData.length > 0 && (
            <table style={{ width: '100%', marginTop: '20px', border: '1px solid white' }}>
              <thead>
                <tr>
                  <th>Category</th>
                  <th>{country1}</th>
                  <th>{country2}</th>
                  <th>Better</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((row, index) => {
                  const isCountry1Better = row.value1 > row.value2;
                  return (
                    <tr key={index}>
                      <td>{row.category}</td>
                      <td>{row.value1} {row.unit1}</td>
                      <td>{row.value2} {row.unit2}</td>
                      <td style={{ color: isCountry1Better ? 'lightgreen' : 'tomato' }}>
                        {isCountry1Better ? country1 : country2}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </>
      )}
    </div>
  );
};

export default ComparisonTable;
