
import React from "react";
import Link from "next/link";

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-3 mt-5">
      <div className="container">

        <div className="row g-4">

          {/* Brand Section */}
          <div className="col-12 col-md-4">
            <h4 className="fw-bold">Navbar</h4>
            <p className="text-white-50">
              Building modern and responsive web experiences.
              Stay connected with us for updates and services.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-6 col-md-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>

            <ul className="list-unstyled">
              <li className="mb-2">
                <Link href="/" className="text-white-50 text-decoration-none">
                  Home
                </Link>
              </li>

              <li className="mb-2">
                <Link href="/about" className="text-white-50 text-decoration-none">
                  About
                </Link>
              </li>

              <li className="mb-2">
                <Link href="/contact" className="text-white-50 text-decoration-none">
                  Contact
                </Link>
              </li>

              <li className="mb-2">
                <Link href="/products" className="text-white-50 text-decoration-none">
                  Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div className="col-6 col-md-4">
            <h5 className="fw-bold mb-3">Contact Us</h5>

            <p className="text-white-50 mb-2">
              Email: info@example.com
            </p>

            <p className="text-white-50 mb-2">
              Phone: +91 9876543210
            </p>

            <p className="text-white-50">
              Location: Kerala, India
            </p>
          </div>

        </div>

        <hr className="border-secondary my-4" />

        {/* Copyright */}
        <div className="text-center">
          <p className="text-white-50 mb-0">
            © {new Date().getFullYear()} Navbar. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
