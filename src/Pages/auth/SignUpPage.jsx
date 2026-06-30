import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { register } from "../../Services/authService";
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
      <h1>Build your team. Grow your career.</h1>
      <p>
        Join Career Portal to connect talented professionals with the right
        opportunities — all in one trusted platform.
      </p>
      <ul className="cp-features">
        <li>
          <span className="cp-feature-check">✓</span> Discover open projects
          matched to your skills
        </li>
        <li>
          <span className="cp-feature-check">✓</span> Source and manage
          candidates effortlessly
        </li>
        <li>
          <span className="cp-feature-check">✓</span> Smart filters for faster,
          better hiring
        </li>
      </ul>
    </div>
    <div className="cp-brand-foot">© 2026 Career Portal. All rights reserved.</div>
  </div>
);

export default function SignupPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    location: "",
    password: "",
    role: "Employee",
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear the field error as the user corrects it.
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setFormError("");
  };

  const validate = () => {
    const next = {};

    if (!formData.firstName.trim()) {
      next.firstName = "First name cannot be empty";
    }
    if (!formData.lastName.trim()) {
      next.lastName = "Last name cannot be empty";
    }
    if (!formData.email.trim()) {
      next.email = "Email cannot be empty";
    } else if (!formData.email.includes("@")) {
      next.email = "Email must contain an '@' symbol";
    }
    if (!formData.phone.trim()) {
      next.phone = "Phone number cannot be empty";
    } else if (!/^[0-9+\-\s]{8,15}$/.test(formData.phone.trim())) {
      next.phone = "Enter a valid phone number";
    }
    if (!formData.location.trim()) {
      next.location = "Location cannot be empty";
    }
    if (!formData.password) {
      next.password = "Password cannot be empty";
    } else if (formData.password.length < 8) {
      next.password = "Password must be at least 8 characters";
    }

    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const result = register({
      fullName: `${formData.firstName.trim()} ${formData.lastName.trim()}`,
      email: formData.email,
      phone: formData.phone.trim(),
      location: formData.location.trim(),
      password: formData.password,
      role: formData.role,
    });

    if (!result.success) {
      setFormError(result.error);
      return;
    }

    navigate("/");
  };

  return (
    <div className="cp-auth">
      <BrandPanel />

      <div className="cp-form-side">
        <form className="cp-card" onSubmit={handleSubmit} noValidate>
          <div className="cp-card-head">
            <h2>Create your account</h2>
            <p>Get started with Career Portal in less than a minute.</p>
          </div>

          {formError && <div className="cp-alert cp-alert-error">{formError}</div>}

          <div className="cp-row">
            <div className="cp-field">
              <label>First Name</label>
              <input
                type="text"
                name="firstName"
                placeholder="John"
                value={formData.firstName}
                onChange={handleChange}
                className={`cp-input${errors.firstName ? " cp-invalid" : ""}`}
              />
              {errors.firstName && (
                <span className="cp-error-text">{errors.firstName}</span>
              )}
            </div>

            <div className="cp-field">
              <label>Last Name</label>
              <input
                type="text"
                name="lastName"
                placeholder="Doe"
                value={formData.lastName}
                onChange={handleChange}
                className={`cp-input${errors.lastName ? " cp-invalid" : ""}`}
              />
              {errors.lastName && (
                <span className="cp-error-text">{errors.lastName}</span>
              )}
            </div>
          </div>

          <div className="cp-field">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="john.doe@example.com"
              value={formData.email}
              onChange={handleChange}
              className={`cp-input${errors.email ? " cp-invalid" : ""}`}
            />
            {errors.email && (
              <span className="cp-error-text">{errors.email}</span>
            )}
          </div>

          <div className="cp-row">
            <div className="cp-field">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={handleChange}
                className={`cp-input${errors.phone ? " cp-invalid" : ""}`}
              />
              {errors.phone && (
                <span className="cp-error-text">{errors.phone}</span>
              )}
            </div>

            <div className="cp-field">
              <label>Location</label>
              <input
                type="text"
                name="location"
                placeholder="Bengaluru, India"
                value={formData.location}
                onChange={handleChange}
                className={`cp-input${errors.location ? " cp-invalid" : ""}`}
              />
              {errors.location && (
                <span className="cp-error-text">{errors.location}</span>
              )}
            </div>
          </div>

          <div className="cp-field">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="At least 8 characters"
              value={formData.password}
              onChange={handleChange}
              className={`cp-input${errors.password ? " cp-invalid" : ""}`}
            />
            {errors.password && (
              <span className="cp-error-text">{errors.password}</span>
            )}
          </div>

          <div className="cp-field">
            <label>I am a</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="cp-input"
            >
              <option value="Employee">Employee</option>
              <option value="Hiring Manager">Hiring Manager</option>
            </select>
          </div>

          <button type="submit" className="cp-btn">
            Create Account
          </button>

          <p className="cp-switch">
            Already have an account?
            <Link to="/">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
 