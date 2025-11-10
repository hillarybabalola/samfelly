import React, { useState } from 'react'
import './Hansteps.css'

const Hansteps = () => {
  const [hoveredStep, setHoveredStep] = useState(null)

  const partnershipHighlights = [
    {
      icon: '🤝',
      title: 'Collaborative Learning',
      description: 'Combining resources and expertise to provide comprehensive educational support'
    },
    {
      icon: '🎓',
      title: 'Mentorship Programs',
      description: 'Connecting students with experienced mentors for guidance and inspiration'
    },
    {
      icon: '💻',
      title: 'Technology Integration',
      description: 'Leveraging modern tools and platforms for enhanced learning experiences'
    },
    {
      icon: '🌟',
      title: 'Community Impact',
      description: 'Creating lasting positive change in students\' lives and their communities'
    }
  ]

  const steps = [
    { number: 1, title: 'Assessment', description: 'Understanding each student\'s needs' },
    { number: 2, title: 'Planning', description: 'Creating personalized learning paths' },
    { number: 3, title: 'Implementation', description: 'Delivering quality tutoring sessions' },
    { number: 4, title: 'Progress Tracking', description: 'Monitoring growth and adjusting' },
    { number: 5, title: 'Success', description: 'Celebrating achievements together' }
  ]

  return (
    <div className="hansteps-page">
      <header className="hansteps-header">
        <div className="partnership-badge">Partnership</div>
        <h1 className="page-title">
          <span className="brand-hansteps">Hansteps</span>
          <span className="connector">×</span>
          <span className="brand-samfelly">Samfelly</span>
        </h1>
        <p className="subtitle">Together, We Build Brighter Futures</p>
      </header>

      <section className="intro-section">
        <div className="intro-card">
          <div className="intro-icon">🚀</div>
          <h2>A Powerful Partnership</h2>
          <p>
            The collaboration between Hansteps and Samfelly represents a commitment to educational
            excellence and student success. By combining our strengths, we create an unparalleled
            learning experience that empowers students to reach their full potential.
          </p>
        </div>
      </section>

      <section className="highlights-section">
        <h2 className="section-title">Partnership Highlights</h2>
        <div className="highlights-grid">
          {partnershipHighlights.map((highlight, index) => (
            <div key={index} className="highlight-card">
              <div className="highlight-icon">{highlight.icon}</div>
              <h3>{highlight.title}</h3>
              <p>{highlight.description}</p>
              <div className="card-shine"></div>
            </div>
          ))}
        </div>
      </section>

      <section className="process-section">
        <h2 className="section-title">Our Approach</h2>
        <p className="process-intro">
          We follow a structured, student-centered approach to ensure success
        </p>
        <div className="steps-timeline">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`step-item ${hoveredStep === index ? 'hovered' : ''}`}
              onMouseEnter={() => setHoveredStep(index)}
              onMouseLeave={() => setHoveredStep(null)}
            >
              <div className="step-number">{step.number}</div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              {index < steps.length - 1 && <div className="step-connector"></div>}
            </div>
          ))}
        </div>
      </section>

      <section className="impact-section">
        <h2 className="section-title">Our Impact</h2>
        <div className="impact-grid">
          <div className="impact-card">
            <div className="impact-visual">
              <div className="progress-ring">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" className="progress-bg"></circle>
                  <circle cx="50" cy="50" r="45" className="progress-fill" style={{strokeDashoffset: 35}}></circle>
                </svg>
                <span className="progress-text">95%</span>
              </div>
            </div>
            <h3>Student Satisfaction</h3>
            <p>Students report improved confidence and grades</p>
          </div>

          <div className="impact-card">
            <div className="impact-visual">
              <div className="progress-ring">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" className="progress-bg"></circle>
                  <circle cx="50" cy="50" r="45" className="progress-fill" style={{strokeDashoffset: 50}}></circle>
                </svg>
                <span className="progress-text">88%</span>
              </div>
            </div>
            <h3>Academic Growth</h3>
            <p>Average grade improvement within first semester</p>
          </div>

          <div className="impact-card">
            <div className="impact-visual">
              <div className="progress-ring">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" className="progress-bg"></circle>
                  <circle cx="50" cy="50" r="45" className="progress-fill" style={{strokeDashoffset: 14}}></circle>
                </svg>
                <span className="progress-text">100%</span>
              </div>
            </div>
            <h3>Dedication</h3>
            <p>Committed to every student's success story</p>
          </div>
        </div>
      </section>

      <section className="testimonial-section">
        <h2 className="section-title">Success Stories</h2>
        <div className="testimonial-container">
          <div className="testimonial-card">
            <div className="quote-icon">"</div>
            <p className="testimonial-text">
              The partnership between Hansteps and Samfelly transformed my learning experience.
              I went from struggling with math to actually enjoying it!
            </p>
            <div className="testimonial-author">
              <span className="author-emoji">🎓</span>
              <div>
                <div className="author-name">Sarah M.</div>
                <div className="author-grade">9th Grade Student</div>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="quote-icon">"</div>
            <p className="testimonial-text">
              This program gave my child the confidence and support needed to succeed.
              The personalized attention makes all the difference.
            </p>
            <div className="testimonial-author">
              <span className="author-emoji">👨‍👩‍👧</span>
              <div>
                <div className="author-name">Johnson Family</div>
                <div className="author-grade">Parent</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-banner">
          <h2>Join Our Community</h2>
          <p>Experience the difference that dedicated support can make</p>
          <button className="cta-button">
            Get Started Today
            <span className="arrow">→</span>
          </button>
        </div>
      </section>
    </div>
  )
}

export default Hansteps
