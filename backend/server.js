const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Blood Donor API Running");
});

/* Test database */
app.get("/testdb", (req, res) => {
  db.query("SELECT 1", (err, result) => {
    if (err) {
      res.send("Database not connected");
    } else {
      res.send("Database connected successfully");
    }
  });
});

/* Get all donors */
app.get("/api/donors", (req, res) => {
  db.query("SELECT * FROM donors", (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.json(result);
    }
  });
});

/* Add donor */
app.post("/api/donors", (req, res) => {
  const donor = req.body;

  const sql = `INSERT INTO donors 
  (name, age, gender, blood_group, phone, city, last_donation, available)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

  db.query(
    sql,
    [
      donor.name,
      donor.age,
      donor.gender,
      donor.blood_group,
      donor.phone,
      donor.city,
      donor.last_donation,
      donor.available,
    ],
    (err, result) => {
      if (err) {
        res.send(err);
      } else {
        res.send("Donor added successfully");
      }
    }
  );
});

/* Delete donor */
app.delete("/api/donors/:id", (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM donors WHERE id = ?", [id], (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.send("Donor deleted");
    }
  });
});

/* ADMIN LOGIN */
app.post("/api/admin/login", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  const sql = "SELECT * FROM admin WHERE username = ? AND password = ?";

  db.query(sql, [username, password], (err, result) => {
    if (result.length > 0) {
      res.json({ success: true });
    } else {
      res.json({ success: false });
    }
  });
});

/* Start server */
app.listen(3000, () => {
  console.log("Server running on port 3000");
});