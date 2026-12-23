import React from 'react';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTruck, faTag, faTshirt, faStar, faFacebookF, faTwitter, faInstagram } from '@fortawesome/free-solid-svg-icons';
import { SocialIcon } from 'react-social-icons'
import './Footer.css';

const Footer = () => {
    const [openDropdown, setOpenDropdown] = useState(null);

    const toggleDropdown = (id) => {
      setOpenDropdown((prev) => (prev === id ? null : id));
    };
    return (
        <footer className='footer'>
            <div className='footer-details'>
                <h4 className='details'>
                    <FontAwesomeIcon icon={faTshirt} size="1x" />
                    Fresh products</h4>
                <div className='vertical-line' />
                <h4 className='details'>
                    <FontAwesomeIcon icon={faTruck} size="1x" />
                    Free delivery
                </h4>
                <div className='vertical-line' />
                <h4 className='details'>
                    <FontAwesomeIcon icon={faTag} size="1x" />
                    Discounts
                </h4>
                <div className='vertical-line' />
                <h4 className='details'>
                    <FontAwesomeIcon icon={faStar} size="1x" />
                    Best price
                </h4>
            </div>
            <hr />
            <div className='footer-pages'>
                <div className='pages'>
                    <h4>
                        About Us
                    </h4>
                    <ul>
                        <li><a href="/about">Company Information</a></li>
                        <li><a href="/story">Our Story</a></li>
                    </ul>
                </div>
                <div className='pages'>
                    <h4>
                        Customer Service
                    </h4>
                    <ul>
                        <li><a href="/contact">Contact Us</a></li>
                        <li><a href="/faq">FAQs</a></li>
                        <li><a href="/shipping">Shipping & Delivery</a></li>
                        <li><a href="/returns">Returns & Exchanges</a></li>
                    </ul>
                </div>
                <div className='pages'>
                    <h4>
                        Account
                    </h4>
                    <ul>
                        <li><a href="/account">My Account</a></li>
                        <li><a href="/OrderStatus">Track Order</a></li>
                    </ul>
                </div>
                <div className='pages'>
                    <h4>
                        Legal
                    </h4>
                    <ul>
                        <li><a href="/privacy-policy">Privacy Policy</a></li>
                        <li><a href="/terms-of-service">Terms of Service</a></li>
                        <li><a href="/cookie-policy">Cookie Policy</a></li>
                        <li><a href="/accessibility">Accessibility</a></li>
                    </ul>
                </div>

            </div>
 {/* Dropdown Sections */}
 <div className="footer-dropdowns">
        {[
          {
            id: "about",
            title: "About Us",
            links: [
              { label: "Company Information", href: "/about" },
              { label: "Our Story", href: "/story" },
            ],
          },
          {
            id: "service",
            title: "Customer Service",
            links: [
              { label: "Contact Us", href: "/contact" },
              { label: "FAQs", href: "/faq" },
              { label: "Shipping & Delivery", href: "/shipping" },
              { label: "Returns & Exchanges", href: "/returns" },
            ],
          },
          {
            id: "account",
            title: "Account",
            links: [
              { label: "My Account", href: "/account" },
              { label: "Track Order", href: "/OrderStatus" },
            ],
          },
          {
            id: "legal",
            title: "Legal",
            links: [
              { label: "Privacy Policy", href: "/privacy-policy" },
              { label: "Terms of Service", href: "/terms-of-service" },
              { label: "Cookie Policy", href: "/cookie-policy" },
              { label: "Accessibility", href: "/accessibility" },
            ],
          },
        ].map(({ id, title, links }) => (
          <div className="dropdown" key={id}>
            <button
              className="btn btn-secondary dropdown-toggle"
              onClick={() => toggleDropdown(id)}
            >
              {title}
            </button>
            {openDropdown === id && (
              <ul className="dropdown-menu">
                {links.map((link, index) => (
                  <li key={index}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

            <div className='footer-bottom'>
                <div className='footer-bottom-content'>
                    <div className='copyright'>
                        <p>Copyright 2024. </p>
                    </div>
                    <div className='social-media'>
                        <SocialIcon url="https://twitter.com" style={{ top: 10, margin: 5, width: 25, height: 25 }} />
                        <SocialIcon url="https://facebook.com" style={{ top: 10, margin: 5, width: 25, height: 25 }} />
                        <SocialIcon url="https://instagram.com" style={{ top: 10, margin: 5, width: 25, height: 25 }} />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
