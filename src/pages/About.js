import React from 'react';
import '../styles/About.css';

const About = () => {
  return (
    <div className="about">
      <div className="about-content">
        <div className="text-content">
          <h2>About Us</h2>
          <p>
            At MediCare, we are dedicated to providing exceptional healthcare services tailored to meet
            the needs of our patients. With state-of-the-art facilities and experienced professionals,
            your health is in safe hands.
          </p>
          
        </div>
        <div className="image-content">
          <img
            src="https://img.freepik.com/free-photo/healthcare-people-hospital-background-concept_53876-148236.jpg"
            alt="About MediCare"
          />
        </div>
      </div>
      
      <div className="learn-more">
        <h2>Learn More About Us</h2>
        <div className="card-grid">
          <div className="card">
            <img
              src="https://img.freepik.com/free-photo/medical-banner-with-doctor-writing_23-2149611193.jpg"
              alt="Expert Care"
            />
            <h3>Our Team</h3>
            <p>Meet our dedicated team of healthcare professionals.</p>
          </div>
          <div className="card">
            <img
              src="https://img.freepik.com/free-photo/stethoscope-desk_53876-139244.jpg"
              alt="Facilities"
            />
            <h3>Facilities</h3>
            <p>Discover our state-of-the-art medical facilities.</p>
          </div>
          <div className="card">
            <img
              src="https://img.freepik.com/free-photo/close-up-patient-having-consultation_53876-140392.jpg"
              alt="Patient Care"
            />
            <h3>Patient Care</h3>
            <p>Learn about our patient-centric approach to healthcare.</p>
          </div>
        </div>
      </div>
      <div className="contact-info">
        <h3>Contact Us</h3>
        <ul>
          <li>
            <strong>Phone:</strong> +1 123-456-7890
          </li>
          <li>
            <strong>Email:</strong> <a href="mailto:contact@medicare.com">contact@medicare.com</a>
          </li>
          <li>
            <strong>Twitter:</strong> <a href="https://twitter.com/medicare">@medicare</a>
          </li>
          <li>
            <strong>Facebook:</strong>{' '}
            <a href="https://facebook.com/medicare">facebook.com/medicare</a>
          </li>
          <li>
            <strong>LinkedIn:</strong>{' '}
            <a href="https://linkedin.com/company/medicare">linkedin.com/company/medicare</a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default About;
