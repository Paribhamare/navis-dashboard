const DataTable = ({ data }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Revenue</th>
          <th>Profit</th>
          <th>Gross Margin</th>
          <th>Region</th>
        </tr>
      </thead>
      <tbody>
        {data.map(row => (
          <tr key={row.id}>
            <td>{row.date}</td>
            <td>{row.revenue}</td>
            <td>{row.profit}</td>
            <td>{row.grossMargin}%</td>
            <td>{row.region}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default DataTable;
