import { useState } from 'react'

const Person = ({ person }) => {
  return (
    <li>{person.name} {person.number}</li>
  )
}

const App = () => {

  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: "112" }
  ])



  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')

  const addName = (event) => {
    event.preventDefault()
    const personObject = { name: newName, number: newNumber }
    if (persons.some(obj => obj.name === newName)) {
      alert(`${newName} is already added to phonebook`)
      return
    }
    else {
      setPersons(persons.concat(personObject))
      setNewName('')
      setNewNumber('')
    }

  }

  const handleInputChange = (event) => {
    console.log(event.target.value)
    setNewName(event.target.value)
  }

  const handleNumberInputChange = (event) => {
    console.log(event.target.value)
    setNewNumber(event.target.value)
  }



  return (
    <div>
      <h2>Phonebook</h2>
      <div>
        <form onSubmit={addName}>
          <div>
            name: <input value={newName} onChange={handleInputChange} />
          </div>
          <div>
            number: <input value={newNumber} onChange={handleNumberInputChange} />
          </div>
          <div>
            <button type="submit">add</button>
          </div>
        </form>

      </div>

      <h2>Numbers</h2>
      <div>
        <ul>
          {persons.map(person => {
            return (<Person key={person.name} person={person}></Person>)
          }
          )}
        </ul>
      </div>
    </div>
  )

}

export default App