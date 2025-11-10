import React, { useState, useEffect } from 'react'
import './Home.css'

const Home = () => {
  const [floatingNotes, setFloatingNotes] = useState([])

  useEffect(() => {
    const notes = [
      { emoji: '📐', delay: 0 },
      { emoji: '✏️', delay: 2 },
      { emoji: '📚', delay: 4 },
      { emoji: '🎨', delay: 1 },
      { emoji: '🔬', delay: 3 },
    ]
    setFloatingNotes(notes)
  }, [])

  return (
    <div className="home-page">
      <div className="floating-elements">
        {floatingNotes.map((note, index) => (
          <span
            key={index}
            className="floating-note"
            style={{ animationDelay: `${note.delay}s` }}
          >
            {note.emoji}
          </span>
        ))}
      </div>

      <header className="home-header">
        <h1 className="home-title">
          Welcome to <span className="highlight">Samfelly</span>
        </h1>
        <p className="home-subtitle">
          Where Learning Meets Fun!
        </p>
      </header>

      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h2>Afterschool Homework Help</h2>
            <p>
              At Samfelly, we believe every student deserves the support they need to succeed.
              Our dedicated team provides personalized homework assistance in a warm, encouraging
              environment that makes learning enjoyable.
            </p>
          </div>
          <div className="hero-image">
            <div className="pencil-holder">
              <span className="pencil">✏️</span>
              <span className="pencil">🖊️</span>
              <span className="pencil">🖍️</span>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <h2 className="section-title">What We Offer</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📖</div>
            <h3>Personalized Tutoring</h3>
            <p>One-on-one support tailored to each student's unique learning style and needs</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Small Groups</h3>
            <p>Collaborative learning sessions that encourage peer support and engagement</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>All Subjects</h3>
            <p>Math, Science, English, History, and more - we've got you covered!</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⏰</div>
            <h3>Flexible Hours</h3>
            <p>Convenient afterschool scheduling that works with your family's routine</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-box">
          <h2>Ready to Get Started?</h2>
          <p>Join our community of learners today!</p>
          <button className="cta-button">
            Enroll Now
            <span className="button-arrow">→</span>
          </button>
        </div>
      </section>

      <footer className="home-footer">
        <p>Made with 💚 for students everywhere</p>
      </footer>
    </div>
  )
}

export default Home
