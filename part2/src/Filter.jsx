const Filter = ({ filter, onFilterChange }) => {
  return (
    <div>
      filter shown with <input
        value={filter}
        onChange={event => onFilterChange(event.target.value)}
      />
    </div>
  )
}

export default Filter
