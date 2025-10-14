import React from "react";
import "../styles/pages.css";

const AboutUs = () => {
    return (
        <div className="page-container">
            <h1 className="p-title">About EduVista</h1>

            <section className="about-sec1">
                <h2>Our Mission</h2>
                <p>At EduVista, we are dedicated to empowering students from the Middle East to achieve their dreams of studying abroad. Our mission is to provide comprehensive guidance, resources, and support to help students navigate the complex process of international education.</p>
            </section>

            <section className="about-sec2">
                <h2>Who We Are</h2>
                <p>EduVista is a leading educational consultancy specializing in study abroad services for students from UAE, Saudi Arabia, Qatar, and other Middle Eastern countries. With years of experience and a team of expert counselors, we have helped thousands of students successfully pursue their higher education goals worldwide.</p>
            </section>

            <section className="about-sec3">
                <h2>Our Services</h2>
                <div className="services-grid">
                    <div className="service-item">
                        <h3>University Selection</h3>
                        <p>Personalized guidance to choose the right university and program that matches your academic goals and career aspirations.</p>
                    </div>
                    <div className="service-item">
                        <h3>Application Assistance</h3>
                        <p>Complete support throughout the application process, including document preparation, essay writing, and submission guidance.</p>
                    </div>
                    <div className="service-item">
                        <h3>Visa Guidance</h3>
                        <p>Expert advice on student visa applications, document requirements, and interview preparation for various countries.</p>
                    </div>
                    <div className="service-item">
                        <h3>Scholarship Support</h3>
                        <p>Help in identifying and applying for scholarships, grants, and financial aid opportunities to make studying abroad affordable.</p>
                    </div>
                    <div className="service-item">
                        <h3>Test Preparation</h3>
                        <p>Comprehensive coaching for TOEFL, IELTS, SAT, GRE, and other standardized tests required for international admissions.</p>
                    </div>
                    <div className="service-item">
                        <h3>Pre-Departure Support</h3>
                        <p>Guidance on accommodation, banking, health insurance, and cultural adaptation to ensure a smooth transition abroad.</p>
                    </div>
                </div>
            </section>

            <section className="about-sec4">
                <h2>Why Choose EduVista?</h2>
                <div className="why-choose-grid">
                    <div className="why-item">
                        <h3>Expert Team</h3>
                        <p>Our counselors have extensive experience with top universities worldwide and stay updated with the latest admission trends.</p>
                    </div>
                    <div className="why-item">
                        <h3>Personalized Approach</h3>
                        <p>We understand that every student is unique and provide tailored solutions based on individual needs and circumstances.</p>
                    </div>
                    <div className="why-item">
                        <h3>High Success Rate</h3>
                        <p>Over 95% of our students receive admissions to their preferred universities, with many securing scholarships.</p>
                    </div>
                    <div className="why-item">
                        <h3>Comprehensive Support</h3>
                        <p>From initial consultation to post-admission support, we are with you every step of the way.</p>
                    </div>
                </div>
            </section>

            <section className="about-sec5">
                <h2>Our Impact</h2>
                <div className="stats-grid">
                    <div className="stat-item">
                        <h3>5000+</h3>
                        <p>Students Guided</p>
                    </div>
                    <div className="stat-item">
                        <h3>200+</h3>
                        <p>Partner Universities</p>
                    </div>
                    <div className="stat-item">
                        <h3>50+</h3>
                        <p>Countries Served</p>
                    </div>
                    <div className="stat-item">
                        <h3>95%</h3>
                        <p>Success Rate</p>
                    </div>
                </div>
            </section>

            <section className="about-sec6">
                <h2>Get Started Today</h2>
                <p>Ready to begin your journey to study abroad? Contact us for a free consultation and take the first step towards your international education dreams.</p>
                <a href="/contact" className="cta-button">Contact Us</a>
            </section>
        </div>
    );
};

export default AboutUs;
