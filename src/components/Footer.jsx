import React from "react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand Section */}
        <div className="footer-logo">
          <h2>Feasto</h2>
          <p>Your go-to place for delicious memories.</p>
        </div>

        {/* Contact Section */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>
            <i className="fas fa-envelope"></i> feasto@example.com
          </p>
          <p>
            <i className="fas fa-phone"></i> +91 98765 43210
          </p>
          <p>
            Opening Hours: <strong>10:00 AM - 11:00 PM</strong>
          </p>
        </div>

        {/* Social Media Section */}
        {/* Social Media Section */}
        <div className="footer-social">
          <h3>Follow Us</h3>
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebook size={24} />
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram size={24} />
          </a>
          <a
            href="https://www.twitter.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaTwitter size={24} />
          </a>
        </div>

        {/* Bottom Line */}
        {/* Developer Section */}
        <div className="footer-dev">
          <h3>Developer</h3>
          <p>
            Crafted with love by <strong> Sneha Ghosh</strong>
          </p>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Feasto. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
