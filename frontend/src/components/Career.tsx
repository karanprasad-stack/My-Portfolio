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
                <h4>Full Stack Developer Intern</h4>
                <h5>Lavanta Naturals — Jaipur</h5>
              </div>
              <h3>01/2026 – 06/2026</h3>
            </div>
            <p>
              Engineered a production-ready e-commerce platform using React.js, Node.js, Express.js, and MongoDB. Designed RESTful APIs, JWT authentication, and role-based access control. Integrated Resend, MSG91, and Razorpay for email verification, OTP authentication, and payments. Delivered catalog, wishlist, shopping cart, promo codes, order management, and managed deployment on Netlify using Git/GitHub.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Developer Intern</h4>
                <h5>Octopyder Services Pvt. Ltd. — Jaipur</h5>
              </div>
              <h3>05/2025 – 08/2025</h3>
            </div>
            <p>
              Developed responsive web interfaces using HTML5, CSS3, JavaScript, and Bootstrap. Integrated frontend components with backend APIs to build dynamic web applications. Improved application responsiveness, resolved UI compatibility issues across browsers, and collaborated using Git.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
