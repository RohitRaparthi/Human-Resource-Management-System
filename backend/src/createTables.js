const db = require("./database");
const bcrypt = require("bcrypt");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS organisations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      organisation_id INTEGER,
      name TEXT,
      email TEXT UNIQUE,
      password_hash TEXT,
      FOREIGN KEY (organisation_id) REFERENCES organisations(id)
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS employees (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      organisation_id INTEGER,
      first_name TEXT,
      last_name TEXT,
      email TEXT,
      FOREIGN KEY (organisation_id) REFERENCES organisations(id)
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS teams (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      organisation_id INTEGER,
      name TEXT,
      description TEXT,
      FOREIGN KEY (organisation_id) REFERENCES organisations(id)
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS employee_teams (
      employee_id INTEGER,
      team_id INTEGER,
      assigned_at TEXT DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (employee_id, team_id),
      FOREIGN KEY (employee_id) REFERENCES employees(id),
      FOREIGN KEY (team_id) REFERENCES teams(id)
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      organisation_id INTEGER,
      user_id INTEGER,
      action TEXT,
      meta TEXT,
      timestamp TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  console.log("Tables ensured");

  db.get(`SELECT COUNT(*) AS count FROM users;`, (err, row) => {
    if (row.count === 0) {
      console.log("Seeding initial data...");

      const hash = bcrypt.hashSync("admin123", 10);

      db.run(
        `INSERT INTO organisations (name) VALUES ('Demo Organisation')`,
        function () {
          const orgId = this.lastID;

          db.run(
            `INSERT INTO users (organisation_id, name, email, password_hash)
             VALUES (?, 'Admin User', 'admin@example.com', ?)`,
            [orgId, hash]
          );

          db.run(
            `INSERT INTO employees (organisation_id, first_name, last_name, email)
             VALUES
             (?, 'John', 'Doe', 'john@example.com'),
             (?, 'Jane', 'Smith', 'jane@example.com'),
             (?, 'Alice', 'Brown', 'alice@example.com')`,
            [orgId, orgId, orgId]
          );

          db.run(
            `INSERT INTO teams (organisation_id, name, description)
             VALUES
             (?, 'Engineering', 'Builds the platform'),
             (?, 'Marketing', 'Promotes the product')`,
            [orgId, orgId]
          );
        }
      );

      console.log("Demo admin => Email: admin@example.com | Password: admin123");
    }
 });
});

module.exports = db;
