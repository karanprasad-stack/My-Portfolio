import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Project-Based Intern</h4>
                <h5>CoE-SENSRS, IIT Ropar</h5>
              </div>
              <h3>01/2026 – Present</h3>
            </div>
            <p>
              Designed and integrated interactive Power BI dashboards into the SENSRS web platform. Resolved frontend and backend issues, improving responsiveness and user experience. Maintained secure and version-controlled development practices.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer Intern</h4>
                <h5>Lavanta Naturals</h5>
              </div>
              <h3>01/2026 – Present</h3>
            </div>
            <p>
              Built and deployed full-stack e-commerce website using the MERN stack. Developed authentication systems and REST APIs. Collaborated on scalable product architecture and performance optimization.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Developer Intern</h4>
                <h5>Octopyder Services Pvt. Ltd.</h5>
              </div>
              <h3>05/2025 – 08/2025</h3>
            </div>
            <p>
              Built responsive web interfaces using HTML, CSS, and JavaScript. Integrated frontend with backend systems. Optimized UI performance across devices.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
