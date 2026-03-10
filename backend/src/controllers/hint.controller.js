const { generateHint } = require("../services/hint.service");

async function getHint(req, res) {

  try {

    const { question, query } = req.body;

    const hint = await generateHint(question, query);

    res.json({ hint });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

}

module.exports = { getHint };