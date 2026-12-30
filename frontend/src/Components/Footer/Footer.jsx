
import React from 'react';
import './Footer.css';
import logo from "../../assets/logo.png";
import { FaInstagram, FaFacebookF } from "react-icons/fa";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-col brand-col">
          <div className="brand-logo">
            <img
              src={logo}
              alt="Raftaar logo"
              style={{
                filter: "brightness(0) invert(1)",
                height: "150px"
              }}
            />
          </div>

          <p className="brand-tagline">
            We believe that every human deserves to feel beautiful and confident.
          </p>
        </div>

        <div className="footer-col about-col">
          <h4 className="footer-heading">ABOUT OUR SHOP</h4>

          <p className="about-text">
            At <strong>Raftaar</strong>, we create premium streetwear that blends modern design with cultural inspiration. Every piece is crafted with quality fabrics, timeless aesthetics, and exceptional comfort—designed for those who wear confidence every day.
          </p>

          <h4 className="footer-heading sub-heading">Get in Touch</h4>

          <div className="contact-info">
            <a href="tel:+61469872444">+61 469 872 444</a>

            <a
              href="mailto:officialraftaar.co@gmail.com"
              className="email-link"
            >
              officialraftaar.co@gmail.com
            </a>
          </div>
        </div>

        <div className="footer-col nav-col">
          <h4 className="footer-heading">SHOP</h4>

          <ul className="footer-links">
            <li><Link to="/" >Home</Link></li>
            <li><Link to="/about" >About</Link></li>
            <li><Link to="/shop" >Shop</Link></li>
            <li><Link to="/contact" >Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-col social-col">
          <h4 className="footer-heading">FOLLOW US</h4>

          <div className="social-icons">
            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://www.instagram.com/raftaar.co?igsh=dnNqNW5ic3h2MHpq&utm_source=qr"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 RAFTAAR Powered by Shopify</p>
      </div>
    </footer>
  );
};

export default Footer;
