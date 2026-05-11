interface Props {
  countryFilter: string;
  setCountryFilter: (val: string) => void;
  sortBy: string;
  setSortBy: (val: string) => void;
  sortDir: string;
  setSortDir: (val: string) => void;
}

export const Filters = ({ countryFilter, setCountryFilter, sortBy, setSortBy, sortDir, setSortDir }: Props) => {
  return (
    <div className="filters-container">
      <input 
        placeholder="Otsi riiki..." 
        value={countryFilter} 
        onChange={e => setCountryFilter(e.target.value)} 
      />
      <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
        <option value="score">Skoor</option>
        <option value="lastName">Nimi</option>
        <option value="country">Riik</option>
      </select>
      <button onClick={() => setSortDir(sortDir === 'asc' ? 'desc' : 'asc')}>
        {sortDir === 'asc' ? '↑' : '↓'}
      </button>
    </div>
  );
};