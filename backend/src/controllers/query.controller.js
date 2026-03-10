const { executeQuery } = require("../services/query.service");

async function runQuery(req, res) {

  try {

    const { query } = req.body;

    const result = await executeQuery(query);

    res.json(result);

  } catch (error) {

    res.status(400).json({
      error: error.message
    });

  }

}

module.exports = { runQuery };