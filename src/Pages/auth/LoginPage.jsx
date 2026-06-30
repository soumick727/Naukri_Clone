import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../../Services/authService";
import "../../Styles/auth.css";

function CareerPortalLogo() {
  return (
    <div className="cp-logo">
      <span className="cp-logo-mark">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      </span>
      <span className="cp-logo-text">
        Career<span> Portal</span>
      </span>
    </div>
  );
}

const BrandPanel = () => (
  <div className="cp-brand">
    <CareerPortalLogo />
    <div className="cp-brand-body">
      <h1>Welcome back to Career Portal.</h1>
      <p>
        Sign in to access your dashboard, manage opportunities, and connect
        talent with the right roles.
      </p>
      <ul className="cp-features">
        <li>
          <span className="cp-feature-check">✓</span> Personalized project &
          candidate matches
        </li>
        <li>
          <span className="cp-feature-check">✓</span> Powerful search and smart
          filters
        </li>
        <li>
          <span className="cp-feature-check">✓</span> Secure, role-based access
        </li>
      </ul>
    </div>
    <div className="cp-brand-foot">© 2026 Career Portal. All rights reserved.</div>
  </div>
);

const LoginPage = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const result = login(email, password);

    if (!result.success) {
      setError(result.error);
      return;
    }

    if (result.user.role === "hiringManager") {
      navigate("/hiring-manager/dashboard");
    } else {
      navigate("/employee/dashboard");
    }
  };

  return (
    <div className="cp-auth">
      <BrandPanel />

      <div className="cp-form-side">
        <form className="cp-card" onSubmit={handleLogin} noValidate>
          <div className="cp-card-head">
            <h2>Sign in</h2>
            <p>Welcome back! Please enter your details.</p>
          </div>

          {error && <div className="cp-alert cp-alert-error">{error}</div>}

          <div className="cp-field">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="cp-input"
              required
            />
          </div>

          <div className="cp-field">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="cp-input"
              required
            />
          </div>

          <button type="submit" className="cp-btn">
            Sign In
          </button>

          <p className="cp-switch">
            New to Career Portal?
            <Link to="/signup">Create an account</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
 