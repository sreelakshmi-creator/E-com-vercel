
import { ServiceBase } from "./baseTemp";
import type { Product } from "../types/Product";

export default class ProductService extends ServiceBase {

  // Fetch all products
  static async getAllProducts(): Promise<Product[]> {

    const response = await fetch(
      this.getUrl("/products")
    );

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const products: Product[] = await response.json();

    return products;
  }


  // Fetch a single product using ID
  static async getProductById(
    id: string
  ): Promise<Product | null> {

    const response = await fetch(
      this.getUrl(`/products/${id}`)
    );

    if (!response.ok) {
      return null;
    }

    const product: Product = await response.json();

    return product;
  }

}
