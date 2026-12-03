function Filter({ search, onSearchChange }) {
  return (
    <div>
      <input
        type="text"
        placeholder="find countries"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  )
}

export default Filter
