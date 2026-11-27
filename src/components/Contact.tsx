import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <p className="contact-cta">
          Actively seeking Summer 2027 Software Engineering Internship
          opportunities where I can contribute to a fast-paced development team.
          Let&apos;s connect or reach out at{" "}
          <a href="mailto:prajwallohithn@gmail.com" data-cursor="disable">
            prajwallohithn@gmail.com
          </a>
        </p>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:prajwallohithn@gmail.com" data-cursor="disable">
                prajwallohithn@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+917406891703" data-cursor="disable">
                +91 7406891703
              </a>
            </p>
            <h4>Location</h4>
            <p>Mysuru, Karnataka, India</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/lohithprajwaln"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/lohith-n-a46938442/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="https://www.instagram.com/lohith_prajwal?gwpx=MXN1dmNqMzM2cHpoNA=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
            <a
              href="https://x.com/lohith_prajwal0"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              data-cursor="disable"
              className="contact-social"
            >
              X <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>LOHITH.N</span>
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
