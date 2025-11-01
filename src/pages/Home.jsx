import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div>
      <section className="hero">
        {/* Replace background-image inline style with real photo URL in CSS or here */}
        <div className="hero-inner container">
          <h1 className="hero-title">EcoThread</h1>
          <p className="hero-sub">Sustainable Fashion for a Better Tomorrow</p>
          <Link to="/shop" className="btn btn-primary">Shop New Arrivals</Link>
        </div>
      </section>

      <section className="mission container">
        <h2 className="mission-title">Our Mission</h2>
        <p className="mission-text">We create beautiful, sustainable garments made from organic and recycled materials. We prioritize transparent supply chains, fair wages, and low-impact production methods.</p>

        <div className="features-row">
          <div className="feature-card">
            <div className="feature-icon">🍃</div>
            <h3>100% Organic</h3>
            <p>From fiber to finish, our cotton is GOTS-certified and grown without harmful chemicals.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">♻️</div>
            <h3>Zero Waste</h3>
            <p>We design to minimize waste and reuse offcuts in new products and packaging.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🤝</div>
            <h3>Fair Trade</h3>
            <p>We partner with factories that ensure safe working conditions and fair pay.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
