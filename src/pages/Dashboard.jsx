import { useEffect, useState } from "react";
import { fetchRecords } from "../services/api";
import RevenueChart from "../components/charts/RevenueChart";
import ProfitChart from "../components/charts/ProfitChart";
import GrossMarginChart from "../components/charts/GrossMarginChart";
import DataTable from "../components/table/DataTable";
import Filters from "../components/filters/Filters";

const Dashboard = () => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [region, setRegion] = useState("All");

  const LIMIT = 20;

  useEffect(() => {
    fetchRecords(page, LIMIT).then(newData => {
      setData(prev => [...prev, ...newData]);
    });
  }, [page]);

  // Lazy Loading
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 100
      ) {
        setPage(prev => prev + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredData =
    region === "All"
      ? data
      : data.filter(item => item.region === region);

  return (
    <div className="container">
      <h1>NAVIS Dashboard</h1>

      <Filters setRegion={setRegion} />

      <div className="charts">
        <RevenueChart data={filteredData} />
        <ProfitChart data={filteredData} />
        <GrossMarginChart data={filteredData} />
      </div>

      <DataTable data={filteredData} />
    </div>
  );
};

export default Dashboard;
