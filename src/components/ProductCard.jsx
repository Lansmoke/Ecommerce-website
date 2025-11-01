import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function ProductCard({product}){
  const { addToCart } = useCart()

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-image" aria-label={product.name}>
        <div className="image-placeholder" role="img" aria-label={product.name}>
          <img src={product.images[0]} alt={product.name} onError={(e) => {e.target.style.display = 'none'}} />
        </div>
      </Link>
      <div className="product-info">
        <div>
          <div className="product-name">{product.name}</div>
          <div className="product-price">${product.price}</div>
        </div>

        <div>
          <button className="btn" onClick={() => addToCart(product, product.sizes?.includes('M') ? 'M' : null, 1)} aria-label={`Add ${product.name} to cart`}>Add</button>
        </div>
      </div>
    </div>
  )
}
