import React, { Component } from "react";
import api from "../services/api";
import "../styles/login.css";

export default class Login extends Component {
  state = { email: "", password: "", error: "" };

  handleLogin = () => {
    const { email, password } = this.state;
    if (!email || !password) {
      return this.setState({ error: "Please enter email and password" });
    }

    api
      .post("/auth/login", { email, password })
      .then((res) => {
        localStorage.setItem("token", res.data.token);
        window.location.href = "/employees";
      })
      .catch(() => this.setState({ error: "Invalid email or password" }));
  };

  render() {
    return (
      <div className="auth-wrapper">
        <div className="auth-card">
          <h1 className="auth-title">Welcome back</h1>
          <p className="auth-subtitle">Sign in to manage your organisation</p>

          {this.state.error && (
            <div className="auth-alert auth-alert-error">
              {this.state.error}
            </div>
          )}

          <label className="field-label">Email</label>
          <input
            className="field-input"
            type="email"
            placeholder="you@company.com"
            onChange={(e) => this.setState({ email: e.target.value })}
          />

          <label className="field-label">Password</label>
          <input
            className="field-input"
            type="password"
            placeholder="••••••••"
            onChange={(e) => this.setState({ password: e.target.value })}
          />

          <button className="primary-btn auth-action-btn" onClick={this.handleLogin}>
            Login
          </button>

          <p className="auth-footer-text">
            New organisation?{" "}
            <a className="link" href="/register">
              Create an account
            </a>
          </p>
        </div>
      </div>
    );
  }
}
