function validateQuery(query) {

  const forbidden = ["drop", "delete", "truncate", "alter"];

  const lower = query.toLowerCase();

  for (let word of forbidden) {
    if (lower.includes(word)) {
      throw new Error("Dangerous query detected");
    }
  }

}

module.exports = validateQuery;