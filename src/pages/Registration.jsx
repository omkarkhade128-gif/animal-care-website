import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageLayout from "../layout/PageLayout";
import "./registration.scss";

const initialForm = {
  fullName: "",
  email: "",
  password: "",
  mobile: "",
  address: "",
};

export default function Registration() {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!/^\d{10}$/.test(form.mobile)) {
      setMessage("Please enter a valid 10-digit mobile number.");
      return;
    }
    // Front-end demo only: connect this form to your registration API to create an account.
    // setMessage(
    //   "Form validated successfully. Connect your backend API to complete registration.",
    // );
    // Redirect to Login page
      navigate("/login_signup");
  };

  return (
    <PageLayout>
      <section
        className="page-hero"
        style={{
          backgroundImage: `linear-gradient(90deg,rgba(18,45,38,.82),rgba(18,45,38,.28)),url(https://images.unsplash.com/photo-1517849845537-4d257902454a)`,
        }}
      >
        <div className="container page-hero-content">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Registration</span>
          </div>
          <h1>Registration</h1>
          <p>
            Create an account to stay connected with adoption, care and animal
            welfare resources.
          </p>
        </div>
      </section>

      <section className="registration-page">
        <div className="registration-photo" aria-hidden="true">
          <div className="registration-photo-content">
            <span className="eyebrow">Join our community</span>
            <h1>Every animal deserves a little more love.</h1>
            <p>
              Create an account to stay connected with adoption, care and animal
              welfare resources.
            </p>
          </div>
        </div>
        <div className="registration-form-wrap">
          <div className="registration-form-card">
            <span className="eyebrow dark">Welcome</span>
            <h2>Create your account</h2>
            <p className="registration-intro">
              Enter your details below to get started.
            </p>
            <form onSubmit={handleSubmit}>
              <div className="registration-field">
                <label htmlFor="fullName">Full name</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                  minLength={2}
                />
              </div>
              <div className="registration-field">
                <label htmlFor="email">Email ID</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="registration-field">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  value={form.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                />
                <small>Use at least 8 characters.</small>
              </div>
              <div className="registration-field">
                <label htmlFor="mobile">Mobile number</label>
                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  placeholder="10-digit mobile number"
                  value={form.mobile}
                  onChange={(event) => {
                    const value = event.target.value
                      .replace(/\D/g, "")
                      .slice(0, 10);
                    setForm((current) => ({ ...current, mobile: value }));
                    setMessage("");
                  }}
                  required
                  pattern="[0-9]{10}"
                  title="Enter a 10-digit mobile number"
                />
              </div>
              <div className="registration-field">
                <label htmlFor="address">Address</label>
                <textarea
                  id="address"
                  name="address"
                  autoComplete="street-address"
                  placeholder="Enter your full address"
                  rows="3"
                  value={form.address}
                  onChange={handleChange}
                  required
                />
              </div>
              {message && (
                <p
                  className={
                    message.startsWith("Please")
                      ? "registration-message error"
                      : "registration-message"
                  }
                  role="status"
                >
                  {message}
                </p>
              )}
              <button className="registration-submit" type="submit">
                Create account <span aria-hidden="true">↗</span>
              </button>
            </form>
            <p className="registration-login">
              Already have an account? <Link to="/login_signup">Sign in</Link>
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
