import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import data from "./data/universities.json";
import "../styles/uniList.css";

const UniversityList = () => {
  const { countryName } = useParams();
  const navigate = useNavigate();

  const country = data.find(
    (item) => item.country.toLowerCase() === countryName.toLowerCase()
  );

  const handleUniversityClick = (university) => {
    navigate(`/universities/${university.id}`);
  };

  if (!country) {
    return <div className="university-list-container">Country not found.</div>;
  }

  return (
    <div className="university-list-container">
      <h2 className="university-list-title">
        Top Universities in {country.country}
      </h2>
      <div className="university-cards">
        {country.universities.map((university) => (
          <div
            key={university.id}
            className="university-card"
            onClick={() => handleUniversityClick(university)}
          >
            <img src={university.image} alt={university.name} />
            <h3>{university.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UniversityList;
