const pool = require("../config/db");
const validateQuery = require("../utils/queryValidator");

async function executeQuery(query) {

  validateQuery(query);

  const result = await pool.query(query);

  return result.rows;

}

module.exports = { executeQuery };