import React from "react";
import "./SignUp.css";

export default function SignUp() {
  return (
    <div className="signup-page">
      <div className="signup-box">
        <h2>Create Account</h2>
        <p>Join us and start your freelancer journey today!</p>

        <form>
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="password" placeholder="Password" required />
          <input type="password" placeholder="Confirm Password" required />

          <button type="submit" className="signup-btn">Sign Up</button>docker run -d -p 3000:80 freelancer-frontend:latest

        </form>

        <p className="login-text">
          Already have an account? <a href="#">Log In</a>
        </p>
      </div>
    </div>
  );
}
