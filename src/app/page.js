// src/app/page.js
'use client';
import { useState, useEffect } from 'react';

export default function Home() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // เรียกใช้ API ที่เราสร้างในข้อ 2.1
    fetch('/api/countries')
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>🌍 Global Countries Data</h1>
      <p style={{ textAlign: 'center', marginBottom: '20px' }}>
        ดึงข้อมูลสาธารณะจาก RestCountries API
      </p>

      {loading ? (
        <p style={{ textAlign: 'center' }}>Loading...</p>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', 
          gap: '20px' 
        }}>
          {countries.map((country, index) => (
            <div key={index} style={{ 
              border: '1px solid #ddd', 
              borderRadius: '8px', 
              padding: '15px', 
              textAlign: 'center',
              boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
            }}>
              <img 
                src={country.flag} 
                alt={country.name} 
                style={{ width: '80px', height: 'auto', borderRadius: '4px', marginBottom: '10px' }} 
              />
              <h3 style={{ margin: '10px 0', fontSize: '1.1rem' }}>{country.name}</h3>
              <p style={{ margin: '5px 0', fontSize: '0.9rem', color: '#555' }}>
                <strong>Region:</strong> {country.region}
              </p>
              <p style={{ margin: '5px 0', fontSize: '0.9rem', color: '#555' }}>
                <strong>Pop:</strong> {country.population.toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}