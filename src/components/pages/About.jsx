import React, { useState } from 'react'
import './About.css'

const About = () => {
  const [activeAccordion, setActiveAccordion] = useState(null)

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index)
  }

  const faqs = [
    {
      question: "What age groups do you serve?",
      answer: "We provide homework help for students from elementary through high school, typically ages 6-18."
    },
    {
      question: "What are your hours?",
      answer: "We're open Monday through Friday, 3:00 PM - 7:00 PM, providing flexible scheduling for afterschool support."
    },
    {
      question: "Do you offer online tutoring?",
      answer: "Yes! We offer both in-person and virtual tutoring options to accommodate different learning preferences and schedules."
    },
    {
      question: "What subjects do you cover?",
      answer: "We cover all major subjects including Math, Science, English, History, Foreign Languages, and more!"
    }
  ]

  return (
    <div className="about-page">
      <header className="about-header">
        <h1 className="page-title">About Samfelly</h1>
        <div className="title-underline"></div>
      </header>

      <section className="mission-section">
        <div className="mission-card">
          <div className="mission-icon">🎯</div>
          <h2>Our Mission</h2>
          <p>
            At Samfelly, our mission is to empower students through personalized academic support
            and create a nurturing environment where learning flourishes. We believe that every
            student has the potential to excel when given the right tools, encouragement, and
            dedicated attention.
          </p>
        </div>
      </section>

      <section className="story-section">
        <h2 className="section-heading">Our Story</h2>
        <div className="story-content">
          <div className="story-text">
            <p>
              Founded with a passion for education and a commitment to community service, Samfelly
              began as a small afterschool program with a big vision: to make quality homework help
              accessible to all students, regardless of their background.
            </p>
            <p>
              What started in a single classroom has grown into a thriving community of learners,
              educators, and volunteers all working together to support academic success. Our dedicated
              team of tutors brings expertise, patience, and enthusiasm to every session.
            </p>
            <p>
              Today, we're proud to have helped hundreds of students build confidence, improve their
              grades, and develop a genuine love for learning that extends far beyond the classroom.
            </p>
          </div>
          <div className="story-stats">
            <div className="stat-box">
              <div className="stat-number">500+</div>
              <div className="stat-label">Students Helped</div>
            </div>
            <div className="stat-box">
              <div className="stat-number">25+</div>
              <div className="stat-label">Expert Tutors</div>
            </div>
            <div className="stat-box">
              <div className="stat-number">10K+</div>
              <div className="stat-label">Hours of Learning</div>
            </div>
          </div>
        </div>
      </section>

      <section className="values-section">
        <h2 className="section-heading">Our Values</h2>
        <div className="values-grid">
          <div className="value-item">
            <span className="value-emoji">💡</span>
            <h3>Excellence</h3>
            <p>We strive for the highest quality in everything we do</p>
          </div>
          <div className="value-item">
            <span className="value-emoji">🤝</span>
            <h3>Community</h3>
            <p>Building strong relationships and supporting each other</p>
          </div>
          <div className="value-item">
            <span className="value-emoji">🌱</span>
            <h3>Growth</h3>
            <p>Fostering continuous learning and personal development</p>
          </div>
          <div className="value-item">
            <span className="value-emoji">❤️</span>
            <h3>Compassion</h3>
            <p>Creating a caring environment where everyone feels valued</p>
          </div>
        </div>
      </section>

      <section className="faq-section">
        <h2 className="section-heading">Frequently Asked Questions</h2>
        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${activeAccordion === index ? 'active' : ''}`}
            >
              <button
                className="faq-question"
                onClick={() => toggleAccordion(index)}
              >
                <span>{faq.question}</span>
                <span className={`faq-icon ${activeAccordion === index ? 'rotate' : ''}`}>
                  +
                </span>
              </button>
              <div className={`faq-answer ${activeAccordion === index ? 'show' : ''}`}>
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="team-section">
        <h2 className="section-heading">Meet Our Team</h2>
        <p className="team-intro">
          Our passionate team of educators and volunteers is dedicated to making a difference
          in students' lives every day.
        </p>
        <div className="team-placeholder">
          <div className="team-icon">👩‍🏫 👨‍🏫 👩‍💼 👨‍💼</div>
          <p>Our amazing team is here to support your learning journey!</p>
        </div>
      </section>
    </div>
  )
}

export default About
