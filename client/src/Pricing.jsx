
import { useState } from 'react';
import './Pricing.css';

function Pricing({ onBack }) {
  const [message, setMessage] = useState('');

  const plans = [
    {
      name: 'Basic',
      description: 'Best for personal use',
      price: 10,
      credits: 100
    },
    {
      name: 'Advanced',
      description: 'Best for business use',
      price: 50,
      credits: 500
    },
    {
      name: 'Business',
      description: 'Best for professional use',
      price: 250,
      credits: 5000
    }
  ];

  return (
    <div className="pricing-page">

      <button className="back-btn" onClick={onBack}>
        Back to Home
      </button>

      <div className="pricing-tag">
        Our Plans
      </div>

      <h1>Choose the plan</h1>

      <p>Purchase credits to generate amazing AI images.</p>

      <div className="pricing-grid">

        {plans.map((plan) => (

          <div className="pricing-card" key={plan.name}>

            <div className="pricing-icon">📷</div>

            <h2>{plan.name}</h2>

            <p>{plan.description}</p>

            <div className="plan-price">
              ${plan.price}
              <span> / {plan.credits} credits</span>
            </div>

            <button
              onClick={() =>
                setMessage(
                  plan.name +
                  ' plan selected. Payment service is not connected yet.'
                )
              }
            >
              Get Started
            </button>

          </div>

        ))}

      </div>

      {message && (
        <p className="pricing-message">{message}</p>
      )}

    </div>
  );
}

export default Pricing;
