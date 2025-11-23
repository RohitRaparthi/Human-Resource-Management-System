import React, { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/teams.css";

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [selectedTeamId, setSelectedTeamId] = useState(null);
  const [teamMembers, setTeamMembers] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [assignEmployeeId, setAssignEmployeeId] = useState("");

  useEffect(() => {
    fetchTeams();
    fetchEmployees();
  }, []);

  const fetchTeams = () => {
    api.get("/teams").then((res) => setTeams(res.data));
  };

  const fetchEmployees = () => {
    api.get("/employees").then((res) => setEmployees(res.data));
  };

  const selectTeam = (id) => {
    setSelectedTeamId(id);
    if (!id) {
      setTeamMembers([]);
      return;
    }
    api.get(`/teams/${id}/employees`).then((res) => setTeamMembers(res.data));
  };

  const createTeam = () => {
    if (!name) return;
    api.post("/teams", { name, description }).then(() => {
      setName("");
      setDescription("");
      fetchTeams();
    });
  };

  const deleteTeam = (id) => {
    api.delete(`/teams/${id}`).then(() => {
      if (selectedTeamId === id) {
        setSelectedTeamId(null);
        setTeamMembers([]);
      }
      fetchTeams();
    });
  };

  const assignEmployee = () => {
    if (!selectedTeamId || !assignEmployeeId) return;
    api
      .post(`/teams/${selectedTeamId}/assign`, { employeeId: assignEmployeeId })
      .then(() => selectTeam(selectedTeamId));
  };

  const unassignEmployee = (employeeId) => {
    if (!selectedTeamId) return;
    api
      .post(`/teams/${selectedTeamId}/unassign`, { employeeId })
      .then(() => selectTeam(selectedTeamId));
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Teams</h2>
          <p className="page-subtitle">
            Group employees into teams and manage team membership.
          </p>
        </div>
      </div>

      <div className="teams-layout">
        <div className="card">
          <h3 className="section-title">Teams</h3>

          <div className="team-create">
            <input
              className="field-input"
              placeholder="Team name (e.g. Engineering)"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="field-input"
              placeholder="Short description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <button className="primary-btn" onClick={createTeam}>
              Add Team
            </button>
          </div>

          <ul className="team-list">
            {teams.map((team) => (
              <li
                key={team.id}
                className={
                  "team-row" + (selectedTeamId === team.id ? " team-row-active" : "")
                }
              >
                <button
                  className="team-name-btn"
                  onClick={() => selectTeam(team.id)}
                >
                  <span className="team-name">{team.name}</span>
                  {team.description && (
                    <span className="team-description">{team.description}</span>
                  )}
                </button>
                <button
                  className="danger-btn team-delete-btn"
                  onClick={() => deleteTeam(team.id)}
                >
                  Delete
                </button>
              </li>
            ))}
            {teams.length === 0 && (
              <p className="empty-state">No teams created yet.</p>
            )}
          </ul>
        </div>

        <div className="card">
          <h3 className="section-title">Team Members</h3>
          {!selectedTeamId ? (
            <p className="empty-state">Select a team to view and manage members.</p>
          ) : (
            <>
              <div className="assign-row">
                <select
                  className="field-input"
                  value={assignEmployeeId}
                  onChange={(e) => setAssignEmployeeId(e.target.value)}
                >
                  <option value="">Select employee to assign</option>
                  {employees.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.first_name} {e.last_name} — {e.email}
                    </option>
                  ))}
                </select>
                <button className="primary-btn" onClick={assignEmployee}>
                  Assign
                </button>
              </div>

              <ul className="team-members-list">
                {teamMembers.map((m) => (
                  <li key={m.id} className="team-member-row">
                    <div>
                      <div className="team-member-name">
                        {m.first_name} {m.last_name}
                      </div>
                      <div className="team-member-email">{m.email}</div>
                    </div>
                    <button
                      className="danger-btn team-member-remove-btn"
                      onClick={() => unassignEmployee(m.id)}
                    >
                      Remove
                    </button>
                  </li>
                ))}
                {teamMembers.length === 0 && (
                  <p className="empty-state">No members in this team yet.</p>
                )}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
