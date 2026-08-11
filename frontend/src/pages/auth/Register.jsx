import { Link, useNavigate } from "react-router-dom";
import { Volleyball } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Temporary registration
    navigate("/player");
  };

  return (
    <div className="auth-page">

      <div className="auth-card register-card">

        <div className="auth-logo">
          <Volleyball size={28} />
        </div>

        <span className="eyebrow">
          PLAYER REGISTRATION
        </span>

        <h1>Create your account</h1>

        <p>
          Register for the MUJ volleyball trials.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="auth-grid">

            <Field
              label="Full Name"
              placeholder="Rahul Sharma"
            />

            <Field
              label="Email"
              placeholder="rahul@university.edu"
            />

            <Field
              label="College Registration No."
              placeholder="2024CSE017"
            />

            <Field
              label="Phone"
              placeholder="9876543210"
            />

            <Field
              label="Year"
              placeholder="2"
            />

            <Field
              label="Height (cm)"
              placeholder="183"
            />

          </div>

          <label className="field">
            <span>Position</span>

            <select required>
              <option value="">
                Select position
              </option>

              <option>Setter</option>
              <option>Outside Hitter</option>
              <option>Opposite</option>
              <option>Middle Blocker</option>
              <option>Libero</option>
              <option>Unsure</option>
            </select>
          </label>

          <label className="field">
            <span>Password</span>

            <input
              type="password"
              placeholder="Create password"
              required
            />
          </label>

          <button className="primary auth-button">
            Create Player Account
          </button>

        </form>

        <div className="auth-footer">
          Already registered?
          <Link to="/login">
            Sign in
          </Link>
        </div>

      </div>

    </div>
  );
}

function Field({ label, placeholder }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        placeholder={placeholder}
        required
      />
    </label>
  );
}