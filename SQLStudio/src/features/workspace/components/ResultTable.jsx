function ResultTable({ data }) {

  if (!data || data.length === 0) {
    return <p className="no-result">No results yet</p>;
  }

  return (
    <table className="result-table">

      <thead>
        <tr>
          {Object.keys(data[0]).map((col) => (
            <th key={col}>{col}</th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.map((row, i) => (
          <tr key={i}>
            {Object.values(row).map((v, j) => (
              <td key={j}>{v}</td>
            ))}
          </tr>
        ))}
      </tbody>

    </table>
  );
}

export default ResultTable;