import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:karanprasad7898@gmail.com" data-cursor="disable">
                karanprasad7898@gmail.com
              </a>
            </p>
            <h4>Phone & Location</h4>
            <p>
              <a href="tel:9661919801" data-cursor="disable">+91 9661919801</a>
              <br />
              Jaipur, Rajasthan, India
            </p>
          </div>
          <div className="contact-box">
            <h4>Education</h4>
            <p>
              B.TECH ( CSE )
              <br />
              Vivekananda Global University (CGPA: 7.8/10)
            </p>
            <h4>Social</h4>
            <a
              href="https://github.com/karanprasad-stack"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://linkedin.com/in/karan-prasad-5a5794214"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Karan Prasad</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
