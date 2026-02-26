import React from 'react';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="container text-center mt-5">
      <h1 className="display-4">Welcome to Stock Simulator</h1>
      <p className="lead">Sign up or log in to start trading with virtual funds.</p>
      <div className="d-flex justify-content-center gap-2">
        <Link className="btn btn-primary" to="/login">
          Login
        </Link>
        <Link className="btn btn-outline-secondary" to="/register">
          Register
        </Link>
      </div>
    </div>
  );
}
