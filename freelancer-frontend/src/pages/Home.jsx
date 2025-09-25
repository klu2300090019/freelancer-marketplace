import React from "react";
import "./Home.css";

export default function Home() {
  return (
    <div className="home">
      <header className="hero">
        <div className="hero-text">
          <h1>Find Your <span>Creative Match</span></h1>
          <p>Connect with talented freelancers for your projects</p>
        </div>
        <img
          src="https://source.unsplash.com/400x300/?teamwork,people"
          alt="Freelancers"
          className="hero-img"
        />
      </header>

      <section className="categories">
        <h2>Featured Categories</h2>
        <div className="category-grid">
          <div className="card blue">🎨 Graphic Design</div>
          <div className="card green">💻 Web Development</div>
          <div className="card red">📢 Digital Marketing</div>
        </div>
      </section>

      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">💡 Post Project</div>
          <div className="step">🔍 Browse & Hire</div>
          <div className="step">🤝 Collaborate & Complete</div>
        </div>
      </section>
    </div>
  );
}
