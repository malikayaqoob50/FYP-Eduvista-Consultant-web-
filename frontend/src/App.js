import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/home";
import Contact from "./pages/contact";
import Countries from "./pages/Countries";
import UniversityList from "./pages/UniversityList";
import UniversityDetails from "./pages/UniversityDetails";
import AboutUs from "./pages/about";
import Blog from "./pages/blog";
import BlogDetails from "./pages/BlogDetails";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<AboutUs/>} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        <Route path="/countries" element={<Countries />} />
        <Route path="/countries/:countryName" element={<UniversityList />} />
        <Route path="/universities/:id" element={<UniversityDetails />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
