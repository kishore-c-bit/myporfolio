import React from "react";
import "./About.css";


const About = () => {
  return (
    <div className="about-container">
      <h1>About Me</h1>

      <div className="about-content">
        <img 
          src="y../../../../../public/logo1.jpeg" 
          alt="Profile" 
          className="about-image"
        />

        <div className="about-text">
          <h2>Hello, I'm Kishore</h2>
          <p>
            I am a passionate full-stack developer specializing in building 
            modern, clean and responsive web applications. I enjoy working with 
            Python, Django, React JS, and SQL. My goal is to create seamless 
            user experiences and powerful backend systems.
          </p>

          <p>
            I love learning new technologies, improving my skills, and turning 
            ideas into real projects. With every project, I aim to write clean, 
            maintainable, and efficient code.
          </p>
        </div>
      </div>
      
    </div>
  );
};

export default About;
