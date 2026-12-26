
import React from 'react';
import './App.css';

function App() {
  return (
    <div className="app">

      <nav className="navbar">
        <div className="logo">📷 imagify</div>

        <div className="nav-links">
          <a href="#pricing">Pricing</a>
          <button>Login</button>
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
          Turn your imagination into visual art
          in seconds.
        </p>

        <button className="generate-btn">
          Generate Images ✨
        </button>
      </section>

    </div>
  );
}

export default App;
