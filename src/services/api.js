import axios from "axios";

const API_URL = "http://localhost:4000/records";

export const fetchRecords = async (page, limit) => {
  const res = await axios.get(
    `${API_URL}?_page=${page}&_limit=${limit}`
  );
  return res.data;
};
