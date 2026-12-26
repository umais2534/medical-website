import React from 'react';
import '../styles/Services.css';

const Services = () => {
  const services = [
    {
      title: 'General Consultation',
      description: 'Our team provides expert advice for all your medical needs.',
    },
    {
      title: 'Emergency Services',
      description: '24/7 emergency services to handle any critical health issues.',
    },
    {
      title: 'Pediatrics',
      description: 'Comprehensive care for infants, children, and adolescents.',
    },
  ];

  return (
    <div className="services">
      <h2>Our Services</h2>
      <div className="services-list">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
