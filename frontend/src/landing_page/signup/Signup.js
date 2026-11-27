import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Signup() {
  const [mobile, setMobile] = useState('');
  const dashboardUrl = process.env.REACT_APP_DASHBOARD_URL || 'http://localhost:3000';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mobile.length === 10) {
      alert(`OTP sent to +91 ${mobile}`);
    } else {
      alert('Please enter a valid 10-digit mobile number');
    }
  };

  return (
    <div className="container py-5 my-5">
      <div className="row align-items-center justify-content-center">
        {/* Left Column - Graphic */}
        <div className="col-12 col-md-6 text-center mb-5 mb-md-0">
          <img
            src="/media/images/signup.png"
            alt="Zerodha Signup"
            className="img-fluid"
            style={{ maxWidth: '85%' }}
          />
        </div>

        {/* Right Column - Form */}
        <div className="col-12 col-md-5 offset-md-1">
          <h2 className="fw-semibold mb-2" style={{ color: '#424242' }}>
            Signup now
          </h2>
          <p className="text-muted mb-4">Or track your existing application.</p>

          <form onSubmit={handleSubmit}>
            <div className="input-group mb-3" style={{ maxWidth: '350px' }}>
              <span className="input-group-text bg-light text-muted">+91</span>
              <input
                type="tel"
                className="form-control"
                placeholder="Your 10-digit mobile number"
                maxLength="10"
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                required
              />
            </div>

            <p className="text-muted" style={{ fontSize: '0.8rem', maxWidth: '350px' }}>
              You will receive an OTP on your number for verification.
            </p>

            <button
              type="submit"
              className="btn btn-primary px-4 py-2 mt-2"
              style={{ backgroundColor: '#387ed1', borderColor: '#387ed1' }}
            >
              Continue
            </button>
          </form>

          <div className="mt-4" style={{ fontSize: '0.85rem' }}>
            <p className="text-muted mb-1">
              Already have an account?{' '}
              <a href={dashboardUrl} className="text-decoration-none" style={{ color: '#387ed1' }}>
                Login to Kite Dashboard
              </a>
            </p>
            <p className="text-muted">
              By proceeding, you agree to the{' '}
              <Link to="/about" className="text-decoration-none" style={{ color: '#387ed1' }}>
                Zerodha terms
              </Link>{' '}
              & privacy policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
