import { Suspense } from "react";

async function Products() {
  await new Promise(resolve =>
    setTimeout(resolve, 3000)
  );

  return <h2>Products Loaded!</h2>;
}

export default function Page() {
  return (
    <div>
      <h1>My Products</h1>

      <Suspense fallback={<p>Loading Products...</p>}>
        <Products />
      </Suspense>
    </div>
  );
}