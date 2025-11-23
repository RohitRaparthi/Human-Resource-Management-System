import React, { Component } from "react";
import api from "../services/api";
import "../styles/employees.css";

export default class Employees extends Component {
  state = {
    employees: [],
    first_name: "",
    last_name: "",
    email: ""
  };

  componentDidMount() {
    this.fetchEmployees();
  }

  fetchEmployees = () => {
    api.get("/employees").then((res) => this.setState({ employees: res.data }));
  };

  handleCreate = () => {
    const { first_name, last_name, email } = this.state;
    if (!first_name || !last_name || !email) return;

    api
      .post("/employees", { first_name, last_name, email })
      .then(() => {
        this.setState({ first_name: "", last_name: "", email: "" });
        this.fetchEmployees();
      });
  };

  render() {
    const { employees, first_name, last_name, email } = this.state;

    return (
      <div>
        <div className="page-header">
          <div>
            <h2 className="page-title">Employees</h2>
            <p className="page-subtitle">
              Manage employees in your organisation and assign them to teams.
            </p>
          </div>
        </div>

        <div className="card employee-form-card">
          <h3 className="section-title">Add New Employee</h3>
          <div className="employee-form-grid">
            <div className="form-group">
              <label className="field-label">First Name</label>
              <input
                className="field-input"
                value={first_name}
                onChange={(e) => this.setState({ first_name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="field-label">Last Name</label>
              <input
                className="field-input"
                value={last_name}
                onChange={(e) => this.setState({ last_name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="field-label">Email</label>
              <input
                className="field-input"
                value={email}
                onChange={(e) => this.setState({ email: e.target.value })}
              />
            </div>
            <div className="form-actions">
              <button className="primary-btn" onClick={this.handleCreate}>
                Add Employee
              </button>
            </div>
          </div>
        </div>

        <div className="card employee-table-card">
          <h3 className="section-title">Employee Directory</h3>
          {employees.length === 0 ? (
            <p className="empty-state">No employees yet. Start by adding one above.</p>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Full Name</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((e, idx) => (
                  <tr key={e.id}>
                    <td>{idx + 1}</td>
                    <td>
                      {e.first_name} {e.last_name}
                    </td>
                    <td>{e.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    );
  }
}
