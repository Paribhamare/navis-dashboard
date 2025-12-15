import { Line } from "react-chartjs-2";
import "chart.js/auto";

const RevenueChart = ({ data }) => {
  const chartData = {
    labels: data.map(d => d.date),
    datasets: [
      {
        label: "Revenue",
        data: data.map(d => d.revenue),
        borderColor: "blue",
        fill: false
      }
    ]
  };

  return <Line data={chartData} />;
};

export default RevenueChart;
