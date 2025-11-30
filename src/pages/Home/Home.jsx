import React from "react";
import "./Home.css";
import Projects from "../../components/Projects/Projects";


const Home = () => {
  return (
    <div className="home-container">
      <div className="home-content">

        <div className="text-section">
          <h1>Hello, I'm <span>Kishore</span></h1>
          <h2>Full-Stack Developer</h2>

          <p>
            I build modern, responsive web applications using 
            Python, Django, React, and SQL. Passionate about creating 
            clean UI & powerful backend systems.
          </p>

          <div className="home-buttons">
            <a href="#contact" className="btn">Hire Me</a>
            <a href="/resume.pdf" download className="btn btn-outline">Download CV</a>
          </div>
        </div>

        <div className="image-section">
          <img src="../../../public/logo.jpeg" alt="Kishore" />
        </div>
        
        <Projects/>
        
       
        

      </div>
    </div>
  );
};

export default Home;
