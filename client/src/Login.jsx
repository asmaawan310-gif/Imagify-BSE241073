
import { useState } from 'react';

function Login({ onClose }) {
  const [mode, setMode] = useState('Login');

  function handleSubmit(e) {
    e.preventDefault();
    alert('Authentication backend is not connected yet.');
  }

  return (
    <div className="login-overlay">

      <form className="login-form" onSubmit={handleSubmit}>

        <button
          type="button"
          className="close-btn"
          onClick={onClose}
        >
          X
        </button>

        <h2>{mode}</h2>

        <p>
          {mode === 'Login'
            ? 'Welcome back! Please sign in.'
            : 'Create your Imagify account.'}
        </p>

        {mode === 'Signup' && (
          <input
            type="text"
            placeholder="Full Name"
            required
          />
        )}

        <input
          type="email"
          placeholder="Email Address"
          required
        />

        <input
          type="password"
          placeholder="Password"
          minLength={6}
          required
        />

        <button type="submit" className="login-submit">
          {mode === 'Login' ? 'Login' : 'Create Account'}
        </button>

        <p>
          {mode === 'Login'
            ? "Don't have an account? "
            : 'Already have an account? '}

          <button
            type="button"
            className="switch-mode"
            onClick={() =>
              setMode(mode === 'Login' ? 'Signup' : 'Login')
            }
          >
            {mode === 'Login' ? 'Sign up' : 'Login'}
          </button>
        </p>

      </form>

    </div>
  );
}

export default Login;
