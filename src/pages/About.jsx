import React from 'react'

export default function About(){
  return (
    <div>
      <section className="about-hero">
        <div className="about-hero-inner container">
          <h1>Our Story</h1>
          <p>Building a sustainable future through mindful design and transparent sourcing.</p>
        </div>
      </section>

      <section className="container who-we-are">
        <h2>Who We Are</h2>
        <p>EcoThread began with a mission to make sustainable fashion accessible without compromising style. We partner with farms and factories that respect people and planet.</p>

        <h2>Our Values</h2>
        <div className="values-grid">
          <div className="value-card">🌍 <h4>Planet First</h4></div>
          <div className="value-card">👥 <h4>People Matter</h4></div>
          <div className="value-card">💖 <h4>Quality Over Quantity</h4></div>
          <div className="value-card">♻️ <h4>Circular Design</h4></div>
        </div>

        <h2>Our Impact</h2>
        <div className="stats-row">
          <div className="stat">10,000+ liters water saved</div>
          <div className="stat">5,000 kg waste diverted</div>
          <div className="stat">200 families supported</div>
        </div>
      </section>

      <section className="team light-green-bg">
        <div className="container">
          <h2>Meet the Team</h2>
          <div className="team-grid">
            <div className="team-card">
              <div className="avatar image-placeholder">M</div>
              <h4>Maya Chen</h4>
              <p>Founder & Creative Director</p>
            </div>

            <div className="team-card">
              <div className="avatar image-placeholder">D</div>
              <h4>David Park</h4>
              <p>Sustainability Officer</p>
            </div>

            <div className="team-card">
              <div className="avatar image-placeholder">S</div>
              <h4>Sofia Rodriguez</h4>
              <p>Head of Production</p>
            </div>

            <div className="team-card">
              <div className="avatar image-placeholder">A</div>
              <h4>Alex Thompson</h4>
              <p>Supply Chain Manager</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
