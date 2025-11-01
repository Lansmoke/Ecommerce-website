import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import products from '../data/products'
import { useCart } from '../context/CartContext'

export default function Product(){
  const { id } = useParams()
  const product = products.find(p => p.id === id)

  const { addToCart } = useCart()
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || null)

  if(!product) return <div className="container">Product not found</div>

  return (
    <div className="container product-detail">
      <div className="product-split">
        <div className="images">
          <div className="main-image image-placeholder">
            <img src={product.images[0]} alt={product.name} onError={(e) => {e.target.style.display = 'none'}} />
          </div>
          <div className="thumb-row">
            {product.images.map((src, i) => (
              <div key={i} className="thumb image-placeholder">
                <img src={src} alt={`${product.name} view ${i+1}`} onError={(e) => {e.target.style.display = 'none'}} />
              </div>
            ))}
          </div>
        </div>

        <div className="details">
          <h1>{product.name}</h1>
          <p className="price">${product.price}</p>
          <p className="desc">{product.description}</p>

          <div className="size-selector">
            <label>Size</label>
            <div className="sizes">
              {(product.sizes || []).map(s => (
                <button key={s} className={s === selectedSize ? 'active' : ''} onClick={() => setSelectedSize(s)} aria-pressed={s === selectedSize}>{s}</button>
              ))}
            </div>
          </div>

          <button className="btn btn-primary full" onClick={() => addToCart(product, selectedSize, 1)}>Add to Cart</button>

          <ul className="product-features">
            <li>✅ 100% GOTS-certified organic cotton</li>
            <li>✅ Fair Trade certified production</li>
            <li>✅ Carbon-neutral shipping</li>
            <li>✅ Biodegradable packaging</li>
          </ul>
        </div>
      </div>

      <section className="reviews">
        <h3>Customer Reviews</h3>
        <div className="review-cards">
          <div className="review-card">
            <div className="stars">★★★★★</div>
            <p className="name">— Jamie</p>
            <p>Love the fit and the fabric. Feels great and looks even better.</p>
          </div>

          <div className="review-card">
            <div className="stars">★★★★☆</div>
            <p className="name">— Priya</p>
            <p>High quality and sustainable. Shipping was fast.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
