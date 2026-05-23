import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({product}) {
  return (
          <div 
            className="col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center" 
            key={product.id} 
          > 
            <div className="card product-card shadow-sm text-center"> 
              <img 
                src={product.image} 
                alt={product.title} 
                 className="card-img-top p-3" 
              /> 
              <div className="card-body d-flex flex-column justify-content-between"> 
                <h6 className="card-title text-truncate">{product.title}</h6> 
                <p className="fw-bold text-primary">${product.price}</p> 
                <Link 
                  className="btn btn-outline-primary mt-auto" 
                  to={`/product/${product.id}`} 
                > 
                  View Details 
                </Link> 
              </div> 
            </div> 
          </div>
    
  )
}
