function CountryDetail({ country, onBack }) {
  const languages = country.languages ? Object.values(country.languages) : []

  return (
    <div>
      {onBack && <button onClick={onBack}>Back</button>}
      <h2>{country.name.common}</h2>
      <div>
        <p>Capital {country.capital?.[0] || 'N/A'}</p>
        <p>Area {country.area}</p>
      </div>

      <h3>Languages</h3>
      <ul>
        {languages.map((language) => (
          <li key={language}>{language}</li>
        ))}
      </ul>

      {country.flags?.png && (
        <div>
          <img
            src={country.flags.png}
            alt={`Flag of ${country.name.common}`}
            style={{ width: '200px' }}
          />
        </div>
      )}
    </div>
  )
}

export default CountryDetail
