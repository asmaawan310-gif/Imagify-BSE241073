import React, { useState } from 'react';
import Login from './Login.jsx';
import Generator from './Generator.jsx';
import Pricing from './Pricing.jsx';
import './App.css';

function App() {

  const [showLogin, setShowLogin] = useState(false);
  const [page, setPage] = useState('home');

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem('user'));
    } catch {
      return null;
    }
  });

  const images = [
    'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=400',
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=400'
  ];

  const steps = [
    {
      icon: '✍️',
      title: 'Describe Your Vision',
      text: 'Type a phrase or sentence describing your image.'
    },
    {
      icon: '✨',
      title: 'Watch the Magic',
      text: 'Our AI transforms your text into a beautiful image.'
    },
    {
      icon: '⬇️',
      title: 'Download and Share',
      text: 'Download your generated image and share it.'
    }
  ];

  function openGenerator() {
    if (!user) {
      setShowLogin(true);
      return;
    }

    setPage('generator');
    window.scrollTo(0, 0);
  }

  function openPricing() {
    setPage('pricing');
    window.scrollTo(0, 0);
  }

  function goHome() {
    setPage('home');
    window.scrollTo(0, 0);
  }

  function handleLogin(userData) {
    setUser(userData);
    setShowLogin(false);
  }

  function handleLogout() {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    setUser(null);
    goHome();
  }

  if (page === 'generator') {
    return <Generator onBack={goHome} />;
  }

  if (page === 'pricing') {
    return <Pricing onBack={goHome} />;
  }

  return (
    <div className="app">

      {showLogin && (
        <Login
          onClose={() => setShowLogin(false)}
          onLogin={handleLogin}
        />
      )}

      <nav className="navbar">

        <div className="logo">📷 imagify</div>

        <div className="nav-links">

          <a
            href="#pricing"
            onClick={e => {
              e.preventDefault();
              openPricing();
            }}
          >
            Pricing
          </a>

          {user ? (
            <>
              <span>✨ Credits: {user.credits}</span>

              <span>Hello, {user.name}</span>

              <button onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <button onClick={() => setShowLogin(true)}>
              Login
            </button>
          )}

        </div>

      </nav>

      <section className="hero">

        <div className="tag">
          Best text to image generator ✨
        </div>

        <h1>
          Turn text to <br />
          <span>image,</span> in seconds.
        </h1>

        <p>
          Unleash your creativity with AI.
          Turn your imagination into visual art in seconds.
        </p>

        <button onClick={openGenerator}>
          Generate Images ✨
        </button>

        <div className="sample-images">
          {[...images, ...images].map((image, index) => (
            <img
              key={index}
              src={image}
              alt="Sample artwork"
            />
          ))}
        </div>

        <small>Sample images for Imagify</small>

      </section>

      <section className="steps-section">

        <h2>How it works</h2>

        <p>Transform Words Into Stunning Images</p>

        <div className="steps">

          {steps.map((step, index) => (
            <div className="step-card" key={index}>

              <div className="step-icon">
                {step.icon}
              </div>

              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>

            </div>
          ))}

        </div>

      </section>

      <section className="description">

        <h2>Create AI Images</h2>

        <p>Turn your imagination into visuals</p>

        <div className="description-content">

          <img
            src={images[0]}
            alt="Landscape example"
          />

          <div>

            <h2>
              Introducing the AI-Powered
              Text to Image Generator
            </h2>

            <p>
              Imagify helps users transform their ideas
              into beautiful images using artificial intelligence.
            </p>

            <p>
              Simply enter a description and let AI
              bring your imagination to life.
            </p>

          </div>

        </div>

      </section>

      <section className="testimonials">

        <h2>Customer testimonials</h2>

        <p>Example customer feedback</p>

        <div className="testimonial-grid">

          {['Donald Jackman', 'Richard Nelson', 'Sarah Smith']
            .map((name, index) => (

              <div className="testimonial-card" key={index}>

                <div className="avatar">👤</div>

                <h3>{name}</h3>

                <p>Creative Designer</p>

                <div className="stars">★★★★★</div>

                <p>
                  Imagify makes creating beautiful
                  images simple and easy.
                </p>

              </div>

            ))}

        </div>

      </section>

      <section className="bottom-section">

        <h2>See the magic. Try now!</h2>

        <button onClick={openGenerator}>
          Generate Images ✨
        </button>

      </section>

      <footer>

        <strong>📷 imagify</strong>

        <p>Copyright © 2026 Imagify. All rights reserved.</p>

      </footer>

    </div>
  );
}

export default App;