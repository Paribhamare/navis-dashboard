const Filters = ({ setRegion }) => {
  return (
    <select onChange={e => setRegion(e.target.value)}>
      <option value="All">All Regions</option>
      <option value="North America">North America</option>
      <option value="Europe">Europe</option>
      <option value="Asia">Asia</option>
    </select>
  );
};

export default Filters;
