import React, { useState } from 'react';
import './Login.css';

function Login({ onClose, onLogin }) {

  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    try {
      const endpoint = isSignup ? 'signup' : 'login';

      const response = await fetch(
        `http://127.0.0.1:4000/api/auth/${endpoint}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            password
          })
        }
      );

      const data = await response.json();

      if (data.success) {
        if (isSignup) {
          setIsSignup(false);
          setMessage('Account created! Please login.');
          setPassword('');
        } else {
          sessionStorage.setItem('token', data.token);
          sessionStorage.setItem(
            'user',
            JSON.stringify(data.user)
          );

          if (onLogin) {
            onLogin(data.user);
          }

          onClose();
        }
      } else {
        setMessage(data.message);
      }

    } catch (error) {
      setMessage('Cannot connect to server.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-overlay">
      <div className="login-box">

        <button
          className="close-btn"
          onClick={onClose}
        >
          ×
        </button>

        <h2>{isSignup ? 'Sign Up' : 'Login'}</h2>

        <p>
          {isSignup
            ? 'Create your Imagify account'
            : 'Welcome back! Please login'}
        </p>

        <form onSubmit={handleSubmit}>

          {isSignup && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading
              ? 'Please wait...'
              : isSignup ? 'Create Account' : 'Login'}
          </button>

        </form>

        {message && <p>{message}</p>}

        <p>
          {isSignup
            ? 'Already have an account? '
            : "Don't have an account? "}

          <span
            style={{
              color: 'blue',
              cursor: 'pointer'
            }}
            onClick={() => {
              setIsSignup(!isSignup);
              setMessage('');
            }}
          >
            {isSignup ? 'Login' : 'Sign Up'}
          </span>
        </p>

      </div>
    </div>
  );
}

export default Login;