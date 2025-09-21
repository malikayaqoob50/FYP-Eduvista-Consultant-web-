// src/pages/UniversityDetails.jsx

import React from 'react';
import { useParams, Link } from 'react-router-dom';
import data from './data/universities.json';
import '../styles/uniDetails.css';

const UniversityDetails = () => {
  const { id } = useParams();

  let university = null;
  let countryName = '';
  let flag = '';

  for (let country of data) {
    university = country.universities.find((u) => u.id === parseInt(id));
    if (university) {
      countryName = country.country;
      flag = country.flag;
      break;
    }
  }

  if (!university) {
    return <div className="university-details-container">University not found.</div>;
  }

  return (
    <div className="university-details-container">
      {/* === University Header Section === */}
      <div className="header-section">
        <img src={university.image} alt={university.name} className="university-logo" />
        <h1>{university.name}</h1>
        <h3>{countryName}</h3>
        <img src={flag} alt={countryName} className="country-flag" />
        <p className="details-description">{university.details}</p>
      </div>

      {/* === Admission Section === */}
      <div className="section">
        <h2>📅 Admission Deadlines</h2>
        <p>{university.admission_deadlines}</p>
      </div>

      {/* === Tuition Fee Section === */}
      <div className="section">
        <h2>💰 Tuition Fee</h2>
        <p>{university.fee}</p>
      </div>

      {/* === Courses Offered Section === */}
      <div className="section">
        <h2>📚 Courses Offered</h2>
        <ul>
          {university.courses.map((course, index) => (
            <li key={index}>{course}</li>
          ))}
        </ul>
      </div>

      {/* === Documents Required Section === */}
      <div className="section">
        <h2>📝 Required Documents</h2>
        <ul>
          {university.documents_required.map((doc, index) => (
            <li key={index}>{doc}</li>
          ))}
        </ul>
      </div>

      {/* === Visa Section === */}
      <div className="section">
        <h2>🛂 Visa Requirements</h2>
        <p>{university.visa_requirements}</p>
      </div>

      {/* === Scholarships Section === */}
      <div className="section">
        <h2>🎓 Scholarships</h2>
        <ul>
          {university.scholarships.map((scholarship, index) => (
            <li key={index}>{scholarship}</li>
          ))}
        </ul>
      </div>

      {/* === Website Section === */}
      {university.website && (
        <div className="section">
          <h2>🔗 Official Website</h2>
          <a
            href={university.website}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-website"
          >
            Visit Website
          </a>
        </div>
      )}

      {/* === Brochure Section === */}
      {university.brochure && (
        <div className="section">
          <h2>📄 Download Brochure</h2>
          <a
            href={university.brochure}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-download"
          >
            Download PDF
          </a>
        </div>
      )}

      {/* === Back Link === */}
      <div className="back-link">
        <Link to="/countries">← Back to Countries</Link>
      </div>
    </div>
  );
};

export default UniversityDetails;
