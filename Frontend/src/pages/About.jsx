import React from "react";

const About = () => {
  const name = "Kundan Kumar Singh";
  const role = "Software Engineer";

  return (
    <main>
      <h1>About Us</h1>
      <p>
        Hello! I am <strong>{name}</strong>, aspiring to grow as a {role} and contribute effectively in the IT industry.
      </p>

      <section>
        <h2>Objective</h2>
        <p>
          To leverage my knowledge of computer science and programming to contribute effectively as a
          software engineer while continuously enhancing my technical and problem-solving skills.
        </p>
      </section>

      <section>
        <h2>Technical Skills</h2>
        <ul>
          <li><strong>Programming Languages:</strong> JavaScript, Java, Python, C# (Basic), SQL</li>
          <li><strong>Frontend/Backend:</strong> HTML5, CSS3, Bootstrap, React.js, Basic Node.js, Express.js</li>
          <li><strong>Database:</strong> MySQL, PostgreSQL</li>
          <li><strong>Developer Tools:</strong> VS Code, Git, GitHub, IntelliJ, Eclipse IDE, Canva</li>
        </ul>
      </section>

      <section>
        <h2>Projects</h2>
        <ul>
          <li>
            <strong>Personal Portfolio Website</strong>
            <br />
            Built a personal portfolio website to showcase skills, projects, and achievements.
            <br />
            Tech Stack: HTML5, CSS3, JavaScript, React.js, MongoDB
            <br />
            🔗 <a href="https://github.com/Kundancse24/Portfolio_Project" target="_blank" rel="noreferrer">GitHub Link</a>
          </li>
          <li>
            <strong>Weather App</strong>
            <br />
            Responsive weather app to display real-time weather data using OpenWeatherMap API.
            <br />
            Tech Stack: HTML5, CSS3, JavaScript, OpenWeatherMap API
            <br />
            🔗 <a href="https://github.com/Kundancse24/weather-app" target="_blank" rel="noreferrer">GitHub Link</a>
          </li>
        </ul>
      </section>
    </main>
  );
};

export default About;
