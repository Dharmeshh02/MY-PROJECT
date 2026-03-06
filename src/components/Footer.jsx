import React from "react";
import "./Footer.css";
import cycle from "../assets/cycle-Footer-img-unscreen.gif";
// import car from "../assets/car.png";

export default function Footer() {
  return (
    <footer className="footer">

      {/* Top Section */}
      <div className="footer-top">

        {/* Left Section */}
        <div className="footer-col">
          <h3>Laptop_देखो</h3>
          <p>
            Your one-stop shop for best laptops online. Stay connected with the
            latest technology.
          </p>

          <div className="subscribe">
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>

          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="footer-col">
          <h3>Follow Us</h3>

          <div className="social-icons">

            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <img
                src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
                alt="Facebook"
              />
            </a>

            <a href="https://twitter.com" target="_blank" rel="noreferrer">
              <img
                src="https://cdn-icons-png.flaticon.com/512/733/733558.png"
                alt="Twitter"
              />
            </a>

            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <img
                src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png"
                alt="Instagram"
              />
            </a>

            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <img
                src="https://cdn-icons-png.flaticon.com/512/174/174857.png"
                alt="LinkedIn"
              />
            </a>

          </div>
        </div>

      </div>

      {/* Animation Section */}
      <div className="footer-animation">

        <img
          src={cycle}
          alt="cycle animation"
          className="cycle"
        />

        {/* <img
          src={car}
          alt="car animation"
          className="car"
        /> */}

      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>© 2025 Laptop_DEKHO. All Rights Reserved.</p>
      </div>

    </footer>
  );
}