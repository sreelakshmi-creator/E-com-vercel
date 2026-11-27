
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

import ProductService from "../../services/productService";

// Product interface
interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

// Page props interface
interface ProductDetailsProps {
  params: Promise<{
    productId: string;
  }>;
}

// Fetch product details
async function getProduct(productId: string): Promise<Product | null> {
  try {
    const product = await ProductService.getProductById(productId);

    if (!product || !product.title) {
      return null;
    }

    return product as Product;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

// Dynamic page metadata
export async function generateMetadata({
  params,
}: ProductDetailsProps) {
  const { productId } = await params;
  const product = await getProduct(productId);

  return {
    title: product ? product.title : "Product Not Found",
    description: product?.description || "Product details",
  };
}

// Product Details Page
export default async function ProductDetails({
  params,
}: ProductDetailsProps) {

  const { productId } = await params;

  // Validate product ID
  if (!/^\d+$/.test(productId)) {
    notFound();
  }

  // Fetch selected product
  const product = await getProduct(productId);

  // Check product availability
  if (!product) {
    notFound();
  }

  return (
    <div className="container py-5">

      {/* Breadcrumb */}
      <div className="mb-4">
        <Link href="/" className="text-decoration-none">
          Home
        </Link>

        {" / "}

        <Link href="/products" className="text-decoration-none">
          Products
        </Link>

        {" / "}

        <span className="text-muted">
          Product Details
        </span>
      </div>

      {/* Product Details */}
      <div className="row g-5 align-items-center">

        {/* Product Image */}
        <div className="col-12 col-md-6">
          <div className="border rounded p-4 text-center">

            <img
              src={product.image}
              alt={product.title}
              className="img-fluid"
              style={{
                height: "400px",
                width: "100%",
                objectFit: "contain",
              }}
            />

          </div>
        </div>

        {/* Product Information */}
        <div className="col-12 col-md-6">

          {/* Category */}
          <span className="badge bg-primary mb-3">
            {product.category}
          </span>

          {/* Title */}
          <h2 className="fw-bold mb-3">
            {product.title}
          </h2>

          {/* Rating */}
          <div className="mb-3">

            <span className="text-warning fs-5">
              ★
            </span>

            <span className="fw-bold">
              {product.rating?.rate ?? "N/A"}
            </span>

            <span className="text-muted ms-2">
              ({product.rating?.count ?? 0} reviews)
            </span>

          </div>

          {/* Price */}
          <h3 className="text-primary fw-bold mb-4">
            ${product.price.toFixed(2)}
          </h3>

          <hr />

          {/* Description */}
          <h5 className="fw-bold">
            Product Description
          </h5>

          <p className="text-muted lh-lg">
            {product.description}
          </p>

          <hr />

          {/* Product ID */}
          <p>
            <strong>Product ID:</strong> {product.id}
          </p>

          <p>
            <strong>Category:</strong> {product.category}
          </p>

          {/* Buttons */}
          <div className="d-flex gap-3 flex-wrap mt-4">

            <button className="btn btn-primary btn-lg">
              Add to Cart
            </button>

            <button className="btn btn-outline-dark btn-lg">
              Buy Now
            </button>

          </div>

          {/* Back to Products */}
          <div className="mt-4">
            <Link
              href="/products"
              className="text-decoration-none"
            >
              ← Back to Products
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
}
