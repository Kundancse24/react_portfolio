import React from "react";

const Home = () => {
  const projects = [
    {
      title: "Weather API",
      description:
        "A web app that fetches real-time weather data using an open weather API with location-based updates.",
      link: "https://github.com/Kundancse24/weather-app",
    },
    {
      title: "Portfolio",
      description:
        "A full‑stack portfolio app with a React frontend and a Spring Boot backend.",
      link: "https://github.com/Kundancse24/Portfolio_Project",
    },
    {
      title: "Event Organiser website",
      description:
        "A modern, mobile‑first event organiser that makes planning simple. Create events, customize details, and share invitation links; Collaborate with family, participants, and public audiences as needed, and share highlights and galleries after the event.",
      link: "https://github.com/Kundancse24",
    },
  ];

  return (
    <main>
      <section className="hero">
        <h1>Welcome to My Portfolio 🚀</h1>
        <p>
          Hi, I'm <strong>Kundan Kumar Singh</strong> — a passionate software Engineer focused on building clean, efficient web applications.
        </p>
      </section>

      <section className="projects">
        <h2>My Projects</h2>
        <div className="card-container">
          {projects.map((project, index) => (
            <div key={index} className="card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link} target="_blank" rel="noreferrer" className="btn">
                View Project
              </a>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;
