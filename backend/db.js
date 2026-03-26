const mysql = require("mysql");

const connection = mysql.createConnection({
  host: "127.0.0.1",
  user: "root",
  password: "Pawan578.",
  database: "bloodbank",
  port: 3306
});

connection.connect((err) => {
  if (err) {
    console.log("MySQL Connection Error:");
    console.log(err);
  } else {
    console.log("Connected to MySQL Database");
  }
});

module.exports = connection;