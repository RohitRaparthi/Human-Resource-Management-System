const express = require("express");
const { authMiddleware } = require("../middlewares/auth");
const db = require("../database");

const router = express.Router();
router.use(authMiddleware);

router.get("/", (req, res) => {
  db.all(
    `SELECT * FROM teams WHERE organisation_id = ?`,
    [req.user.orgId],
    (err, rows) => {
      if (err) return res.status(500).json({ message: "DB error" });
      res.json(rows);
    }
  );
});

router.post("/", (req, res) => {
  const { name, description } = req.body;
  db.run(
    `INSERT INTO teams (organisation_id, name, description) VALUES (?, ?, ?)`,
    [req.user.orgId, name, description],
    function (err) {
      if (err) return res.status(500).json({ message: "Insert failed" });
      res.json({ id: this.lastID, name, description });
    }
  );
});

router.put("/:id", (req, res) => {
  const { name, description } = req.body;
  const { id } = req.params;
  db.run(
    `UPDATE teams SET name = ?, description = ? WHERE id = ? AND organisation_id = ?`,
    [name, description, id, req.user.orgId],
    function (err) {
      if (err) return res.status(500).json({ message: "Update failed" });
      if (this.changes === 0)
        return res.status(404).json({ message: "Not found" });
      res.json({ id, name, description });
    }
  );
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.run(
    `DELETE FROM teams WHERE id = ? AND organisation_id = ?`,
    [id, req.user.orgId],
    function (err) {
      if (err) return res.status(500).json({ message: "Delete failed" });
      if (this.changes === 0)
        return res.status(404).json({ message: "Not found" });
      res.json({ message: "Deleted" });
    }
  );
});

router.post("/:id/assign", (req, res) => {
  const { employeeId } = req.body;
  const { id: teamId } = req.params;
  db.run(
    `INSERT OR IGNORE INTO employee_teams (employee_id, team_id) VALUES (?, ?)`,
    [employeeId, teamId],
    function (err) {
      if (err) return res.status(500).json({ message: "Assign failed" });
      res.json({ message: "Assigned" });
    }
  );
});

router.post("/:id/unassign", (req, res) => {
  const { employeeId } = req.body;
  const { id: teamId } = req.params;
  db.run(
    `DELETE FROM employee_teams WHERE employee_id = ? AND team_id = ?`,
    [employeeId, teamId],
    function (err) {
      if (err) return res.status(500).json({ message: "Unassign failed" });
      res.json({ message: "Unassigned" });
    }
  );
});

router.get("/:id/employees", (req, res) => {
  const { id: teamId } = req.params;
  db.all(
    `SELECT e.* FROM employees e
     JOIN employee_teams et ON e.id = et.employee_id
     WHERE et.team_id = ? AND e.organisation_id = ?`,
    [teamId, req.user.orgId],
    (err, rows) => {
      if (err) return res.status(500).json({ message: "DB error" });
      res.json(rows);
    }
  );
});

module.exports = router;
