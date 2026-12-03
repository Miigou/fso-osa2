function CountryList({ countries, onSelectCountry }) {
  return (
    <div>
      {countries.map((country) => (
        <div key={country.name.common}>
          {country.name.common}{' '}
          <button onClick={() => onSelectCountry(country)}>Show</button>
        </div>
      ))}
    </div>
  )
}

export default CountryList
