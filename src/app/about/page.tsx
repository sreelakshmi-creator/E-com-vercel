
import React from "react";
import Link from "next/link";

export default function About() {
  return (
    <div className="container py-5">

      {/* Page Heading */}
      <div className="text-center mb-5">
        <h1 className="fw-bold display-5">About Shop Ease</h1>
        <p className="text-muted">
          Your one-stop destination for a seamless shopping experience.
        </p>
      </div>

      {/* About Section */}
      <div className="row align-items-center g-4 mb-5">

        <div className="col-12 col-md-6">
          <img
            src="https://cdn.dribbble.com/userupload/42033754/file/original-6363ce71b2e39386f5f5b2ffaa6f7d2e.png?resize=400x300"
            alt="Online shopping"
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-12 col-md-6">
          <h2 className="fw-bold mb-3">Who We Are</h2>

          <p className="text-muted">
            Shop Ease is a modern online shopping platform designed
            to make shopping simple, convenient, and enjoyable.
            We provide a wide range of products across different
            categories to meet your everyday needs.
          </p>

          <p className="text-muted">
            Our goal is to provide customers with a user-friendly
            shopping experience, quality products, and easy navigation.
          </p>

          <Link href="/products" className="btn btn-primary mt-2">
            Explore Products
          </Link>
        </div>

      </div>

      {/* Mission and Vision */}
      <div className="row g-4 text-center mb-5">

        <div className="col-12 col-md-6">
          <div className="card h-100 border-0 shadow-sm p-4">
            <div className="card-body">
              <h3 className="fw-bold text-primary mb-3">Our Mission</h3>
              <p className="text-muted mb-0">
                To make online shopping easy and accessible by
                offering a convenient platform with a variety
                of products.
              </p>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6">
          <div className="card h-100 border-0 shadow-sm p-4">
            <div className="card-body">
              <h3 className="fw-bold text-primary mb-3">Our Vision</h3>
              <p className="text-muted mb-0">
                To become a trusted online shopping destination
                by delivering a smooth and enjoyable shopping
                experience for everyone.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Why Choose Us */}
      <div className="text-center mb-4">
        <h2 className="fw-bold">Why Choose Shop Ease?</h2>
        <p className="text-muted">
          Making your shopping experience better.
        </p>
      </div>

      <div className="row g-4 text-center">

        <div className="col-12 col-md-4">
          <div className="p-4 border rounded h-100">
            <h2>🛍️</h2>
            <h5 className="fw-bold">Wide Product Range</h5>
            <p className="text-muted mb-0">
              Discover products across multiple categories.
            </p>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="p-4 border rounded h-100">
            <h2>🚚</h2>
            <h5 className="fw-bold">Easy Shopping</h5>
            <p className="text-muted mb-0">
              Enjoy a simple and convenient shopping process.
            </p>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="p-4 border rounded h-100">
            <h2>💳</h2>
            <h5 className="fw-bold">Secure Experience</h5>
            <p className="text-muted mb-0">
              Enjoy a smooth and reliable shopping experience.
            </p>
          </div>
        </div>

      </div>

      {/* Bottom CTA */}
      <div className="bg-primary text-white text-center rounded p-5 mt-5">
        <h2 className="fw-bold">Start Shopping with Shop Ease!</h2>
        <p className="mb-3">
          Explore our products and find what you need.
        </p>

        <Link href="/products" className="btn btn-light">
          Shop Now
        </Link>
      </div>

    </div>
  );
}


