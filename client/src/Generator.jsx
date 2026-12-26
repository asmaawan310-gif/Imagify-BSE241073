
import { useState } from 'react';
import './Generator.css';

function Generator({ onBack }) {
  const [prompt, setPrompt] = useState('');
  const [message, setMessage] = useState('');

  function generateImage(e) {
    e.preventDefault();

    if (!prompt.trim()) {
      setMessage('Please enter an image description.');
      return;
    }

    setMessage('AI service is not connected yet.');
  }

  return (
    <div className="generator-page">

      <button className="back-btn" onClick={onBack}>
        Back to Home
      </button>

      <h1>Generate AI Images</h1>

      <p>Turn your imagination into beautiful images.</p>

      <div className="image-preview">
        <span>🎨</span>
        <p>Your generated image will appear here</p>
      </div>

      <form className="prompt-form" onSubmit={generateImage}>

        <input
          type="text"
          placeholder="Describe what you want to generate..."
          value={prompt}
          onChange={(e) => {
            setPrompt(e.target.value);
            setMessage('');
          }}
          required
        />

        <button type="submit">
          Generate
        </button>

      </form>

      {message && <p className="generator-message">{message}</p>}

    </div>
  );
}

export default Generator;
