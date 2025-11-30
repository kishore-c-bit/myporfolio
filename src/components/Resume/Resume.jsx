import React from "react";
import "./Resume.css";

const Resume = () => {
  return (
    <div className="resume-container">
      <h1>My Resume</h1>

      <div className="resume-sections">

        {/* Education */}
        <div className="resume-box">
          <h2>Education</h2>
          <ul>
            <li>
              <h3>Bachelor of Computer Science</h3>
              <p>XYZ College — 2021–2024</p>
            </li>
            <li>
              <h3>Higher Secondary School</h3>
              <p>ABC School — 2019–2021</p>
            </li>
          </ul>
        </div>

        {/* Experience */}
        <div className="resume-box">
          <h2>Experience</h2>
          <ul>
            <li>
              <h3>Full-Stack Developer (Intern)</h3>
              <p>Worked on Python, Django, React, SQL — Built CRUD applications.</p>
            </li>
            <li>
              <h3>Freelance Web Developer</h3>
              <p>Developed responsive websites using React & Django REST API.</p>
            </li>
          </ul>
        </div>

        {/* Skills */}
        <div className="resume-box">
          <h2>Technical Skills</h2>
          <ul>
            <li>Python</li>
            <li>Django</li>
            <li>React JS</li>
            <li>SQL</li>
            <li>Git & GitHub</li>
            <li>REST API</li>
          </ul>
        </div>

      </div>

      {/* Download Button */}
      <a href="/resume.pdf" download className="resume-btn">
        Download Resume
      </a>
    </div>
  );
};

export default Resume;
