import React from "react";

export default async function CategoryProducts(props:any) {
    console.log("Search Params:",props)
    const  {categoryName,productId}=await props.params;
    console.log("Category Name:",categoryName)
    console.log("Product Id:",productId);
    const searchParams=await props.searchParams;
    console.log("SearchParams :",searchParams);
    const color= searchParams.color;
    const size=searchParams.size;
    return(
        <div>
         <h2>Category Product Page</h2>
         <p>Category :{categoryName}</p>
         <p>Product ID :{productId}</p>
         <p>Color :{color}</p>
         <p>Size :{size}</p>
        </div>
    )

}
