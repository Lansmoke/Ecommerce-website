import React from 'react'
import { useCart } from '../context/CartContext'

export default function Cart(){
  const { items, updateQuantity, removeItem, clearCart } = useCart()

  const subtotal = items.reduce((s,i) => s + (i.product.price * i.quantity), 0)

  return (
    <div className="container">
      <h1>Your Cart</h1>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          <div className="cart-items">
            {items.map((it, idx) => (
              <div key={idx} className="cart-item">
                <div className="cart-image image-placeholder" aria-hidden>
                  <img src={it.product.images[0]} alt={it.product.name} onError={(e) => {e.target.style.display = 'none'}} />
                </div>
                <div className="cart-info">
                  <h4>{it.product.name}</h4>
                  <p>Size: {it.size || '—'}</p>
                  <p>${it.product.price} × {it.quantity} = ${it.product.price * it.quantity}</p>
                  <div>
                    <label htmlFor={`qty-${idx}`}>Qty: </label>
                    <input id={`qty-${idx}`} type="number" min="1" value={it.quantity} onChange={(e) => updateQuantity(it.id, it.size, Number(e.target.value))} />
                    <button onClick={() => removeItem(it.id, it.size)}>Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Subtotal: ${subtotal}</h3>
            <button className="btn btn-primary">Checkout (placeholder)</button>
            <button className="btn" onClick={clearCart}>Clear Cart</button>
          </div>
        </div>
      )}
    </div>
  )
}
