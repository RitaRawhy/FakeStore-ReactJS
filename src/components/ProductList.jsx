import React, { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import ProductCard from "./ProductCard";
import ClipLoader from "react-spinners/ClipLoader"; // npm install react-spinners 
import "../Product.css"; 

export default function ProductList() {
  const { products, categories, getProductsByCategory, getProducts } =
    useContext(ProductContext);
     // Show spinner while products are loading 
  if (products.length === 0) { 
    return ( 
      <div className="loading-screen d-flex justify-content-center align-items-center"> 
        <ClipLoader color="#0d6efd" size={100} /> 
      </div> 
    ); 
  } 
  return (
    <>
      <div className="mb-3">
        <button className="btn btn-outline-primary me-2" onClick={getProducts}>
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            className="btn btn-outline-secondary me-2"
            onClick={() => getProductsByCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
       <h1 className="fw-bold mb-5 text-center">Products List</h1>
         <div className="row justify-content-center align-items-center g-4"> 
        {products.map((product) => {
          return (
            <>
              <ProductCard id={product.id} product={product} />
            </>
          );
        })}
      </div>
    </>
  );
}
