import Link from "next/link";

import ProductService from "../services/productService";
import type { Product } from "../types/Product";

import ProductCard from "../components/product-card/ProductCard";
// import { metadata } from "../layout";
import { title } from "process";
import { Metadata } from "next";

async function getProducts() {
  const prodres = await ProductService.getAllProducts();
  return prodres;
}
export const metadata:Metadata={
  title:"Product List page"
}
export default async function Products() {

  const products = await getProducts() ;



  return (
    <div className="container py-5">

      <div className="text-center mb-5">
        <h1 className="fw-bold display-5">Our Products</h1>
        <p className="text-muted">
          Discover amazing products at the best prices.
        </p>
      </div>

      <div className="d-flex justify-content-between mb-4">
        <h4 className="fw-bold">All Products</h4>
        <span className="badge bg-primary fs-6">
          {products.length} Products
        </span>
      </div>

      <div className="row g-4">

        {products.map((product) => (

  <div
    className="col-6 col-md-4 col-lg-3"
    key={product.id}
  >

    <ProductCard product={product} />

  </div>

))}

      </div>

      <div className="text-center mt-5">
        <Link href="/" className="btn btn-outline-dark">
          Back to Home
        </Link>
      </div>

    </div>
  );
}
