import React from "react";
import axios from "axios";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "../ProductDetails.css"; 
import { Helmet } from "react-helmet";
import Swal from "sweetalert2";

export default function ProductDetails() {
  const [product, setProduct] = useState([]);
  const { id } = useParams();
  const getProduct = async () => {
    const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
    setProduct(response.data);
  };
  useEffect(() => {
    getProduct();
  }, [id]);
  console.log(product);

  const addToCart =()=>{
    Swal.fire({
      icon :"success",
      title: "Add To Cart",
      text: `${product.title} is added successfully to Cart`,
      confirmButtonColor :"#0d6efd"
    })
  }

  return (
    <>
<Helmet>
  <title>{product.title}</title>
</Helmet>
      <div className="card mb-3 p-3">
        <div className="row">
          <div className="col-md-4">
            <img
              src={product.image}
              alt={product.title}
              className="img-fluid"
            />
          </div>
          <div className="col-md-8">
            <h3>{product.title}</h3>
            <p className="text-muted">{product.category}</p>
            <p>{product.description}</p>
            <h4>${product.price}</h4>
            <button className="btn btn-primary" onClick={addToCart}>Add To Cart</button>
          </div>
        </div>
      </div>
    </>
  );
}
