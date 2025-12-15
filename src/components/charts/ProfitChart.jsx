import { useEffect, useRef } from "react";
import * as d3 from "d3";

const ProfitChart = ({ data }) => {
  const svgRef = useRef();

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const limitedData = data.slice(0, 10);

    svg
      .selectAll("rect")
      .data(limitedData)
      .enter()
      .append("rect")
      .attr("x", (d, i) => i * 35)
      .attr("y", d => 200 - d.profit / 500)
      .attr("width", 30)
      .attr("height", d => d.profit / 500)
      .attr("fill", "green");
  }, [data]);

  return <svg ref={svgRef} width="400" height="200" />;
};

export default ProfitChart;
