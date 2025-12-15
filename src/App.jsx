// App.jsx (simplified example)
import React, { useState, useEffect } from "react";
import RevenueChart from "./components/charts/RevenueChart"
import ProfitChart from "./components/charts/ProfitChart";
import GrossMarginDisplay from "./components/charts/GrossMarginChart";
import DataTable from "./components/table/DataTable";

export default function App() {
  const [records, setRecords] = useState([]);
  const [filterRegion, setFilterRegion] = useState("All");

  useEffect(() => {
    fetch("http://localhost:4000/records")
      .then(res => res.json())
      .then(data => setRecords(data));
  }, []);

  const filteredRecords =
    filterRegion === "All"
      ? records
      : records.filter(r => r.region === filterRegion);

  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h1 style={{textAlign: "center"}}>NAVIS Dashboard</h1>

      {/* Region Filter */}
      <label>
        Region:
        <select
          value={filterRegion}
          onChange={e => setFilterRegion(e.target.value)}
          style={{ marginLeft: 10, padding: 5 }}
        >
          <option>All</option>
          <option>North America</option>
          <option>Europe</option>
          <option>Asia</option>
        </select>
      </label>

      {/* Charts in flex container */}
      <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
        <div style={{ flex: 1 }}>
          <RevenueChart data={filteredRecords} />
        </div>
        <div style={{ flex: 1 }}>
          <ProfitChart data={filteredRecords} />
        </div>
        <div style={{ flexBasis: 200 }}>
          <GrossMarginDisplay data={filteredRecords} />
        </div>
      </div>

      {/* Data table */}
      <div style={{ marginTop: 40 }}>
        <DataTable data={filteredRecords} />
      </div>
    </div>
  );
}
