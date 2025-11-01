import React from 'react'

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h4>Shop</h4>
          <ul>
            <li>Women</li>
            <li>Men</li>
            <li>Kids</li>
          </ul>
        </div>
        <div>
          <h4>About</h4>
          <ul>
            <li>Our Story</li>
            <li>Mission</li>
            <li>Impact</li>
          </ul>
        </div>
        <div>
          <h4>Support</h4>
          <ul>
            <li>Help</li>
            <li>Shipping</li>
            <li>Returns</li>
          </ul>
        </div>
        <div>
          <h4>Connect</h4>
          <ul>
            <li>Instagram</li>
            <li>Facebook</li>
            <li>Pinterest</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} EcoThread. All rights reserved.</p>
      </div>
    </footer>
  )
}
