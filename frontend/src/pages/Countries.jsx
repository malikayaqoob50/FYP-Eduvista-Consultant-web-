import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import universitiesData from "./data/universities.json";
import "../styles/countries.css";

const Countries = () => {
  const [countries, setCountries] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setCountries(universitiesData);
  }, []);

  const filteredCountries = countries.filter((country) =>
    country.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="countries-container">
      <h1>Study Destinations</h1>
      <p>Select a country to view top universities.</p>

      <input
        type="text"
        placeholder="Search for a country..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="search-box"
      />

      <div className="countries-list">
        {filteredCountries.length > 0 ? (
          filteredCountries.map((country) => (
            <Link to={`/countries/${country.country}`}>
            <div className="country-card">
              <img src={country.flag} alt={country.country} />
              <h3>{country.country}</h3>
            </div>
          </Link>
          ))
        ) : (
          <p>No countries found.</p>
        )}
      </div>
    </div>
  );
};

export default Countries;
