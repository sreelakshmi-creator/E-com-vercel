
import React from "react";
import Link from "next/link";

export default function Home() {
  return (
    <div>

      {/* Hero Section */}
      <section className="bg-primary text-white py-5">
        <div className="container">
          <div className="row align-items-center g-4 py-4">

            <div className="col-12 col-md-6">
              <h1 className="display-4 fw-bold">
                Welcome to Shop Ease
              </h1>

              <p className="lead mt-3">
                Discover amazing products at great prices.
                Shop your favourites from the comfort of your home.
              </p>
<Link href="/products" className="btn btn-light btn-lg mt-3">
  Shop Now
</Link>
            </div>

            <div className="col-12 col-md-6">
              <img
                src="https://i.pinimg.com/1200x/be/c9/89/bec9896e299b993efd15cd56a78dde57.jpg"
                alt="Online Shopping"
                className="img-fluid rounded shadow"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container py-5">

        <div className="text-center mb-4">
          <h2 className="fw-bold">Shop By Categories</h2>
          <p className="text-muted">
            Explore our popular shopping categories.
          </p>
        </div>

        <div className="row g-4 text-center">

          <div className="col-6 col-md-3">
            <div className="card h-100 shadow-sm border-0 p-3">
              <h1>👕</h1>
              <h5 className="fw-bold">Fashion</h5>
              <p className="text-muted">Trendy clothing</p>
            </div>
          </div>

          <div className="col-6 col-md-3">
            <div className="card h-100 shadow-sm border-0 p-3">
              <h1>💻</h1>
              <h5 className="fw-bold">Electronics</h5>
              <p className="text-muted">Latest gadgets</p>
            </div>
          </div>

          <div className="col-6 col-md-3">
            <div className="card h-100 shadow-sm border-0 p-3">
              <h1>💍</h1>
              <h5 className="fw-bold">Jewellery</h5>
              <p className="text-muted">Beautiful accessories</p>
            </div>
          </div>

          <div className="col-6 col-md-3">
            <div className="card h-100 shadow-sm border-0 p-3">
              <h1>🏠</h1>
              <h5 className="fw-bold">Home</h5>
              <p className="text-muted">Home essentials</p>
            </div>
          </div>

        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-light py-5">
        <div className="container">

          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="fw-bold">Featured Products</h2>
              <p className="text-muted mb-0">
                Discover our latest collections.
              </p>
            </div>

            <Link href="/products" className="btn btn-outline-primary">
              View All
            </Link>
          </div>

          <div className="row g-4">

            {/* Product 1 */}
            <div className="col-6 col-md-4 col-lg-3">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src="https://i.pinimg.com/1200x/5f/bc/4d/5fbc4dbc3b2c1f3881ae54b6c985fb49.jpg"
                  className="card-img-top p-3"
                  alt="Backpack"
                  style={{ height: "220px", objectFit: "contain" }}
                />

                <div className="card-body text-center">
                  <h6 className="fw-bold">Backpack</h6>
                  <p className="text-primary fw-bold">$109.95</p>

                  <Link href="/products" className="btn btn-primary btn-sm w-100">
                    View Products
                  </Link>
                </div>
              </div>
            </div>

            {/* Product 2 */}
            <div className="col-6 col-md-4 col-lg-3">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src="https://i.pinimg.com/736x/b8/a0/4e/b8a04eaafcdf5e81e4281c51b9830780.jpg"
                  className="card-img-top p-3"
                  alt="Men's Jacket"
                  style={{ height: "220px", objectFit: "contain" }}
                />

                <div className="card-body text-center">
                  <h6 className="fw-bold">Men's Jacket</h6>
                  <p className="text-primary fw-bold">$55.99</p>

                  <Link href="/products" className="btn btn-primary btn-sm w-100">
                    View Products
                  </Link>
                </div>
              </div>
            </div>

            {/* Product 3 */}
            <div className="col-6 col-md-4 col-lg-3">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src="https://i.pinimg.com/736x/4f/bd/f3/4fbdf318f5b6bba4951fbbdb2d9af956.jpg"
                  className="card-img-top p-3"
                  alt="Gold Ring"
                  style={{ height: "220px", objectFit: "contain" }}
                />

                <div className="card-body text-center">
                  <h6 className="fw-bold">Gold Ring</h6>
                  <p className="text-primary fw-bold">$695.00</p>

                  <Link href="/products" className="btn btn-primary btn-sm w-100">
                    View Products
                  </Link>
                </div>
              </div>
            </div>

            {/* Product 4 */}
            <div className="col-6 col-md-4 col-lg-3">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src="https://i.pinimg.com/736x/c6/08/f8/c608f81df228383597fe68da8857fc85.jpg"
                  className="card-img-top p-3"
                  alt="Monitor"
                  style={{ height: "220px", objectFit: "contain" }}
                />

                <div className="card-body text-center">
                  <h6 className="fw-bold">Monitor</h6>
                  <p className="text-primary fw-bold">$599.99</p>

                  <Link href="/products" className="btn btn-primary btn-sm w-100">
                    View Products
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Shopping Banner */}
      <section className="container py-5">
        <div className="bg-dark text-white text-center rounded p-5">
          <h2 className="fw-bold">Enjoy Your Shopping Experience!</h2>

          <p className="text-white-50 mt-3">
            Find everything you need in one place with Shop Ease.
          </p>

          <Link href="/products" className="btn btn-primary btn-lg mt-2">
            Start Shopping
          </Link>
        </div>
      </section>

    </div>
  );
}
