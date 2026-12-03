import { useState, useEffect } from 'react'
import Filter from './components/Filter'
import CountryList from './components/CountryList'
import CountryDetail from './components/CountryDetail'

function App() {
  const [search, setSearch] = useState('')
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedCountry, setSelectedCountry] = useState(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (search.trim() === '') {
        setCountries([])
        setSelectedCountry(null)
        setLoading(false)
        return
      }

      setLoading(true)
      fetch(`https://studies.cs.helsinki.fi/restcountries/api/all`)
        .then(response => response.json())
        .then(data => {
          const filtered = data.filter(country =>
            country.name.common.toLowerCase().includes(search.toLowerCase())
          )
          setCountries(filtered)
          setSelectedCountry(null)
        })
        .catch(error => {
          console.error('Error fetching countries:', error)
          setCountries([])
          setSelectedCountry(null)
        })
        .finally(() => {
          setLoading(false)
        })
    }, 500)

    return () => clearTimeout(timer)
  }, [search])

  const renderContent = () => {
    if (loading) {
      return <div>Loading...</div>
    }

    if (selectedCountry) {
      return <CountryDetail country={selectedCountry} onBack={() => setSelectedCountry(null)} />
    }

    if (countries.length > 10) {
      return <div>Too many matches, specify another filter</div>
    }

    if (countries.length > 1) {
      return <CountryList countries={countries} onSelectCountry={setSelectedCountry} />
    }

    if (countries.length === 1) {
      return <CountryDetail country={countries[0]} />
    }

    return null
  }

  return (
    <div className="container">
      <h1>Find Countries</h1>
      <Filter search={search} onSearchChange={setSearch} />
      {renderContent()}
    </div>
  )
}

export default App
