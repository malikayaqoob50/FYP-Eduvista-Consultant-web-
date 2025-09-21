import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import data from "../pages/data/universities.json";
import "../styles/global.css";
import { useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";


const Header =()=> {
  const [menuOpen, setMenuOpen]= useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const[query, setQuery] = useState("");
  const[suggestions, setSuggestions]= useState([]);
  const navigate = useNavigate();

  const handlechange =(e) => {
    const value = e.target.value.toLowerCase();
    setQuery(value);

    if(value.length ===0){
      setSuggestions([]);
      return;
    }

    const matches = [];
    data.forEach((country) => {

      if(country.country.toLowerCase().includes(value)){
        matches.push({type: "country", name:country.country });
      }

      country.universities.forEach((uni) => {
        if(uni.name.toLowerCase().includes(value)) {
          matches.push({ type: "university", name: uni.name, id: uni.id});
        }
      });
      
    });
    setSuggestions(matches.slice(0,7));
  };

const handleSelect = (item) => {
  setQuery("");
  setSuggestions([]);

  if(item.type === "country") {
   navigate(`/countries/${item.name}`);
} else {
  navigate(`/universities/${item.id}`);
}
};

return (
  <nav className="navbar">
    <img src={ require("../assets/logoo.png") } alt="logo" className="logo-image"  />

    <ul>
    {isHome ? (
  <ul>
    <li><NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink></li>
    <li><NavLink to="/countries" className={({ isActive }) => isActive ? "active" : ""}>Countries</NavLink></li>
    <li><NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>Contact Us</NavLink></li>
    <li><NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>About Us</NavLink></li>
    <li><NavLink to="/blog" className={({ isActive }) => isActive ? "active" : ""}>Blog</NavLink></li>
<Link to="/signup">
  <button className="signup">
    <i className="fas fa-user-plus"></i> Sign Up
  </button>
</Link>
  </ul>
) : (
  <>
    <li onClick={() => setMenuOpen(!menuOpen)} className="menu-toggle"> ☰</li>
    {menuOpen && (
      <div className="side-dropdown">
        <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
        <NavLink to="/countries" onClick={() => setMenuOpen(false)}>Countries</NavLink>
        <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
        <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
        <NavLink to="/blog" onClick={() => setMenuOpen(false)}>Blog</NavLink>
        
      </div>
    )}
  </>
)}

    </ul>

    <div className="header-searchbar">
              <input type="text"  placeholder="search country and university..." value={query} onChange={handlechange} className="search-input"/>
                      <FontAwesomeIcon icon={faSearch} className="search-icon" />

      {suggestions.length > 0 && (
        <ul className="suggestions-list" >

          {suggestions.map((item, idx) => (
             <li key={idx} onClick={() => handleSelect(item)}>
              {item.type === "country" ?  "🌍" : "🎓"} {item.name}
             </li>
          ))}
        </ul>
      )}
    </div>
  </nav>
);

};

export default Header;
