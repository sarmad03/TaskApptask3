import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <section className="hero-container">
      <div className="hero-content">
        <h1 className="hero-title">TaskFlow</h1>
        <p className="hero-subtitle">Organize your life, one task at a time..</p>
        <button className="hero-button">Get Started</button>
      </div>
    </section>
  );
}

export default Hero;
