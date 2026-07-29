import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          Software Developer with internship experience in startup and research environments, building scalable software solutions across frontend, backend, and database systems. Experienced in application development, RESTful API integration, database management, and delivering reliable, user-focused solutions with a strong foundation in software engineering principles.
        </p>
        <div className="about-edu">
          <span className="edu-title">Education</span>
          <p className="edu-details">
            <strong>B.TECH (CSE)</strong> — Vivekananda Global University, Jaipur
          </p>
          <p className="edu-sub">
            08/2023 – Present &nbsp;|&nbsp; <strong>CGPA: 7.8 / 10.00</strong>
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
