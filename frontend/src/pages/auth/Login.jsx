
import { Link, useNavigate } from "react-router-dom";
import { Volleyball } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    // Temporary test credentials
    if (
      email === "admin@sportsmuj.com" &&
      password === "Admin@muj2026_Test"
    ) {
      navigate("/admin");
    } else if (
      email === "rahul.sharma@gmail.com" &&
      password === "player123"
    ) {
      navigate("/player");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-logo">
          <Volleyball size={28} />
        </div>

        <span className="eyebrow">
          MUJ VOLLEYBALL
        </span>

        <h1>Welcome back</h1>

        <p>
          Sign in to manage your volleyball trial.
        </p>

        <form onSubmit={handleLogin}>

          <label className="field">
            <span>Email</span>
            <input
              name="email"
              type="email"
              placeholder="you@university.edu"
              required
            />
          </label>

          <label className="field">
            <span>Password</span>
            <input
              name="password"
              type="password"
              placeholder="••••••••"
              required
            />
          </label>

          <button
            type="submit"
            className="primary auth-button"
          >
            Sign In
          </button>

        </form>

        <div className="auth-footer">
          Don't have an account?
          <Link to="/register">
            Register
          </Link>
        </div>

      </div>
    </div>
  );
}

