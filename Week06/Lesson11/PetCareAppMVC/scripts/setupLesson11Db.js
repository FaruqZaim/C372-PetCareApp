const fs = require('fs');
const path = require('path');
const mysql = require('mysql2');
const pool = require('../config/db');

const configured = pool.config.connectionConfig;
const setupConnection = mysql.createConnection({
  host: configured.host,
  port: configured.port,
  user: configured.user,
  password: configured.password,
  multipleStatements: true
});

const schema = fs.readFileSync(path.join(__dirname, '..', 'db.sql'), 'utf8');

setupConnection.connect(connectionError => {
  if (connectionError) {
    console.error('Lesson 11 database connection failed:', connectionError.message);
    setupConnection.destroy();
    pool.end();
    process.exitCode = 1;
    return;
  }

  setupConnection.query(schema, error => {
    setupConnection.end();
    pool.end();
    if (error) {
      console.error('Lesson 11 database setup failed:', error.message);
      process.exitCode = 1;
      return;
    }
    console.log('Lesson 11 database and sample data are ready.');
  });
});
