import React from "react";

const Footer = () => {
  return (
    <footer>
      <p>&copy; 2025 Portfolio App. All rights reserved.</p>
      <div className="social-icons">
        <a href="https://github.com/yourusername" target="_blank" rel="noreferrer">
          <i className="fab fa-github"></i>
        </a>
        <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer">
          <i className="fab fa-linkedin"></i>
        </a>
        <a href="https://twitter.com/yourusername" target="_blank" rel="noreferrer">
          <i className="fab fa-x-twitter"></i>
        </a>
        <a href="mailto:yourname@gmail.com">
          <i className="fas fa-envelope"></i>
        </a>
      </div>
    </footer>
  );
};

export default Footer;
