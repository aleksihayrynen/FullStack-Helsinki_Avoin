import { useState, useEffect } from 'react'
import getCountrieAPI from './services/getCountrieAPI'






const FilterSection = ({ newFilter, handleInputChange }) => {
  return (
    <div>
      find countries<input value={newFilter} onChange={handleInputChange} />
    </div>
  )
}

const SearchResults = ({ filteredList, newFilter, selectCountryInput }) => {

  if (newFilter === '') {
    return null
  }
  if (filteredList.length > 10) {
    return (
      <p>Too many results found: Results found {filteredList.length}</p>
    )
  }

  if (filteredList.length === 0) {
    return <p>No matches</p>
  }

  if (filteredList.length === 1) {
    return <CountryInformation key={filteredList[0].cca3} country={filteredList[0]} />
  }

  return (
    <ul>
      {filteredList.map(country => (
        <FilterItem key={country.cca3} country={country} selectCountryInput={selectCountryInput} />
      ))}
    </ul>
  )
}

const FilterItem = ({ country, selectCountryInput }) => {
  return (
    <li>{country.name.common}
      <button onClick={() => selectCountryInput(country.name.common)}>
        Show
      </button>
    </li>
  )

}

const CountryInformation = ({ country }) => {
  const [weather, setWeather] = useState(null)
  const [lat, lon] = country.capitalInfo?.latlng ?? country.latlng ?? []

  useEffect(() => {
    if (lat === undefined) return
    getCountrieAPI.getWeather(lat, lon)
      .then(data => {
        setWeather(data)
      })
  }, [lat, lon])


  return (
    <div>
      <h1>{country.name.common}</h1>
      <div>
        <p>Capital: {country.capital?.join(', ')}</p>
        <p>Area: {country.area}</p>
      </div>
      <div>
        <h1>Languages</h1>
        <div>
          <ul>
            {Object.values(country.languages ?? {}).map(language => (
              <li key={language}>{language}</li>
            ))}
          </ul>
        </div>
        <div>
          <img src={country.flags.png} />
        </div>
      </div>
      {weather && (
        <div>
          <h2>Weather in {country.capital?.[0]}</h2>
          <p>Temperature: {weather.current.temperature_2m} {weather.current_units.temperature_2m}</p>
          <p>Wind: {weather.current.wind_speed_10m} {weather.current_units.wind_speed_10m}</p>
        </div>
      )}
    </div>
  )
}




function App() {
  const [countryList, setCountryList] = useState([])
  const [newFilter, setNewFilter] = useState("")
  // const [filteredList, setFilteredList] = useState([])

  const filteredList = countryList.filter(country =>
    country.name.common.toLowerCase().includes(newFilter.toLowerCase())
  )


  const handleInputChange = (event) => {
    setNewFilter(event.target.value)
  }

  const selectCountryInput = (name) => {
    setNewFilter(name)
  }


  useEffect(() => {
    getCountrieAPI.getAllCountryNames()
      .then(response => {
        setCountryList(response)
      })
  }, [])





  return (
    <div>
      <h1>Hello</h1>
      <FilterSection newFilter={newFilter} handleInputChange={handleInputChange} ></FilterSection>
      <SearchResults filteredList={filteredList} newFilter={newFilter} selectCountryInput={selectCountryInput} />
    </div>
  )
}

export default App
