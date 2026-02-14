import React from "react";

function Services() {
  const items = [
    "Construction & Civil Engineering",
    "Metal Fabrication & Manufacturing",
    "Business & Management Consulting",
    "International Trade & Events",
    "Environmental & Waste Management",
  ];

  return (
    <section className="services">
      <h3>Our Services</h3>
      <ul>
        {items.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default Services;
