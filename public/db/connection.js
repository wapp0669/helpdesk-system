const mysql = require("mysql2");

const db = mysql.createConnection({
 host:"localhost",
 user:"root",
 password:"YOURPASSWORD",
 database:"helpdesk"
});

module.exports = db;
