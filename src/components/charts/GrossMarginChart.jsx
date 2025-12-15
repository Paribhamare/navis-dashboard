const GrossMarginChart = ({ data }) => {
  const avg =
    data.reduce((sum, d) => sum + d.grossMargin, 0) /
    (data.length || 1);

  return (
    <div className="card">
      <h3>Avg Gross Margin</h3>
      <h2>{avg.toFixed(2)}%</h2>
    </div>
  );
};

export default GrossMarginChart;
