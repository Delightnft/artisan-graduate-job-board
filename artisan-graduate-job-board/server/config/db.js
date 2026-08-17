const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "job_board",
  password: "0816567",
  port: 5432
});

module.exports = pool;