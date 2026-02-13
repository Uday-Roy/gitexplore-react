import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-col">
            <div className="footer-logo">
              <i className="fab fa-github"></i> GitExplore
            </div>
            <p className="footer-description">
              Discover GitHub profiles instantly. Built with modern web
              technologies for developers and recruiters.
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#features">Features</a>
              </li>
              <li>
                <a href="#explorer">Explorer</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul className="footer-contact">
              <li>
                <i className="fas fa-map-marker-alt"></i> VVIT, Purnia, Bihar
              </li>
              <li>
                <i className="fas fa-phone-alt"></i> +91 9142620172
              </li>
              <li>
                <i className="fas fa-envelope"></i> udayroytech@gmail.com
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="https://github.com/Uday-Roy" aria-label="GitHub">
                <i className="fab fa-github"></i>
              </a>
              <a href="https://x.com/home" aria-label="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/udaykrroy/"
                aria-label="LinkedIn"
              >
                <i className="fab fa-linkedin"></i>
              </a>
              <a
                href="https://www.instagram.com/uday.kr.roy/"
                aria-label="Instagram"
              >
                <i className="fab fa-instagram"></i>
              </a>
            </div>
            <div className="newsletter">
              <h4>Newsletter</h4>
              <form
                className="newsletter-form"
                onSubmit={(e) => e.preventDefault()}
              >
                <input type="email" placeholder="Your email" required />
                <button type="submit">
                  <i className="fas fa-paper-plane"></i>
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; 2026 GitExplore. All rights reserved. |{" "}
            <a href="#">Privacy Policy</a> | <a href="#">Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
