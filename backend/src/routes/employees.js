const express = require("express");
const { authMiddleware } = require("../middlewares/auth");
const db = require("../database");
const router = express.Router();

router.use(authMiddleware);

router.get("/", (req, res) => {
  db.all(
    `SELECT * FROM employees WHERE organisation_id = ?`,
    [req.user.orgId],
    (_, rows) => res.json(rows)
  );
});

router.post("/", (req, res) => {
  const { first_name, last_name, email } = req.body;
  db.run(
    `INSERT INTO employees(organisation_id, first_name, last_name, email)
     VALUES(?, ?, ?, ?)`,
    [req.user.orgId, first_name, last_name, email],
    function () {
      res.json({ id: this.lastID, first_name, last_name, email });
    }
  );
});

module.exports = router;
