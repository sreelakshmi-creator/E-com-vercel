
import React from "react";
import Link from "next/link";

export default function Contact() {
  return (
    <div className="container py-5">

      {/* Page Heading */}
      <div className="text-center mb-5">
        <h1 className="fw-bold display-5">Contact Us</h1>
        <p className="text-muted">
          We'd love to hear from you. Get in touch with our team!
        </p>
      </div>

      <div className="row g-4">

        {/* Contact Information */}
        <div className="col-12 col-md-5">

          <div className="bg-primary text-white rounded p-4 h-100">
            <h3 className="fw-bold mb-4">Get In Touch</h3>

            <p className="mb-4">
              Have questions about our products or orders?
              Feel free to contact us. We are happy to help!
            </p>

            <div className="mb-4">
              <h5>📍 Address</h5>
              <p className="mb-0">
                Kerala, India
              </p>
            </div>

            <div className="mb-4">
              <h5>📧 Email</h5>
              <p className="mb-0">
                info@shopease.com
              </p>
            </div>

            <div className="mb-4">
              <h5>📞 Phone</h5>
              <p className="mb-0">
                +91 9876543210
              </p>
            </div>

            <div>
              <h5>⏰ Working Hours</h5>
              <p className="mb-0">
                Monday - Saturday: 9 AM - 6 PM
              </p>
            </div>
          </div>

        </div>

        {/* Contact Form */}
        <div className="col-12 col-md-7">

          <div className="card border-0 shadow-sm p-4 h-100">
            <h3 className="fw-bold mb-4">Send Us a Message</h3>

            <form>

              <div className="mb-3">
                <label className="form-label">Your Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Subject</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter subject"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  rows={5}
                  placeholder="Write your message here..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100"
              >
                Send Message
              </button>

            </form>
          </div>

        </div>

      </div>

      {/* Bottom Section */}
      <div className="text-center mt-5">
        <h4 className="fw-bold">Thank You for Choosing Shop Ease!</h4>
        <p className="text-muted">
          Your satisfaction is our priority.
        </p>

        <Link href="/products" className="btn btn-outline-primary">
          Explore Products
        </Link>
      </div>

    </div>
  );
}
