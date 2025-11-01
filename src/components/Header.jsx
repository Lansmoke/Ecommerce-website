import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Header(){
  const { totalItems } = useCart()

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="logo">
          <Link to="/" className="logo-link">EcoThread</Link>
        </div>

        <nav className="main-nav">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/cart" aria-label="View cart">Cart{totalItems > 0 ? ` (${totalItems})` : ''}</Link>
        </nav>
      </div>
    </header>
  )
}
