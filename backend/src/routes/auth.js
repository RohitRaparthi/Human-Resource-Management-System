const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../database");
require("dotenv").config();

const router = express.Router();

router.post("/register", (req, res) => {
  const { orgName, adminName, email, password } = req.body;

  const hash = bcrypt.hashSync(password, 10);

  db.run(`INSERT INTO organisations(name) VALUES(?)`, [orgName], function (err) {
    if (err) return res.status(500).json({ message: "Organisation create failed" });

    const orgId = this.lastID;

    db.run(
      `INSERT INTO users (organisation_id, name, email, password_hash)
       VALUES (?, ?, ?, ?)`,
      [orgId, adminName, email, hash],
      function (err2) {
        if (err2) return res.status(500).json({ message: "User create failed" });

        const userId = this.lastID;

        const token = jwt.sign(
          { userId, orgId },
          process.env.JWT_SECRET,
          { expiresIn: "8h" }
        );

        res.json({ token });
      }
    );
  });
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.get(`SELECT * FROM users WHERE email = ?`, [email], (err, user) => {
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const validPass = bcrypt.compareSync(password, user.password_hash);
    if (!validPass) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { userId: user.id, orgId: user.organisation_id },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    res.json({ token });
  });
});

module.exports = router;
