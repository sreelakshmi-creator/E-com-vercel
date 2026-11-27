
"use client";

import React from "react";
import Link from "next/link";
import type { Product } from "../../types/Product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product: prod,
}: ProductCardProps) {

  const selectProd = () => {
    console.log("Selected Product:", prod);
    
   
  };

  return (
    <Link
      href={`/products/${prod.id}`}
      onClick={selectProd}
      className="text-decoration-none text-dark"
    >
      <div className="card h-100 shadow-sm border-0 product-card">

        <div className="p-3">
          <img
            src={prod.image}
            alt={prod.title}
            className="card-img-top"
            style={{
              height: "200px",
              width: "100%",
              objectFit: "contain",
            }}
          />
        </div>

        <div className="card-body d-flex flex-column">

          <span className="badge bg-light text-dark mb-2 align-self-start">
            {prod.category}
          </span>

          <h6 className="fw-bold">{prod.title}</h6>

          <p className="text-muted small">
            {prod.description.substring(0, 75)}...
          </p>

          <div className="mb-3">
            <span className="text-warning">★</span>
            {prod.rating.rate} ({prod.rating.count} reviews)
          </div>

          <h5 className="text-primary fw-bold mt-auto">
            ${prod.price.toFixed(2)}
          </h5>

          <div className="btn btn-primary w-100 mt-2">
            View Details
          </div>

        </div>
      </div>
    </Link>
  );
}
