import React, { Component } from "react";
import api from "../services/api";
import "../styles/login.css";

export default class Register extends Component {
  state = {
    orgName: "",
    adminName: "",
    email: "",
    password: "",
    error: ""
  };

  handleRegister = () => {
    const { orgName, adminName, email, password } = this.state;
    if (!orgName || !adminName || !email || !password) {
      return this.setState({ error: "Please fill in all fields" });
    }

    api
      .post("/auth/register", { orgName, adminName, email, password })
      .then((res) => {
        localStorage.setItem("token", res.data.token);
        window.location.href = "/employees";
      })
      .catch(() => this.setState({ error: "Registration failed" }));
  };

  render() {
    return (
      <div className="auth-wrapper">
        <div className="auth-card">
          <h1 className="auth-title">Create organisation</h1>
          <p className="auth-subtitle">
            Set up an admin account for your HRMS workspace
          </p>

          {this.state.error && (
            <div className="auth-alert auth-alert-error">
              {this.state.error}
            </div>
          )}

          <label className="field-label">Organisation Name</label>
          <input
            className="field-input"
            placeholder="Evallo Technologies"
            onChange={(e) => this.setState({ orgName: e.target.value })}
          />

          <label className="field-label">Admin Full Name</label>
          <input
            className="field-input"
            placeholder="HR Manager"
            onChange={(e) => this.setState({ adminName: e.target.value })}
          />

          <label className="field-label">Admin Email</label>
          <input
            className="field-input"
            type="email"
            placeholder="admin@company.com"
            onChange={(e) => this.setState({ email: e.target.value })}
          />

          <label className="field-label">Password</label>
          <input
            className="field-input"
            type="password"
            placeholder="Choose a strong password"
            onChange={(e) => this.setState({ password: e.target.value })}
          />

          <button className="primary-btn auth-action-btn" onClick={this.handleRegister}>
            Create Account
          </button>

          <p className="auth-footer-text">
            Already registered?{" "}
            <a className="link" href="/login">
              Login here
            </a>
          </p>
        </div>
      </div>
    );
  }
}
