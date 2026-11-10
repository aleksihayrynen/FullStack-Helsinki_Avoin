import { Component, useState, useEffect } from 'react'
import axios from 'axios'

const Person = ({ person }) => <li>{person.name} {person.number}</li>

const Filter = ({ newFilter, handleFilterChange }) => {
  return (
    <div>
      filter shown with <input value={newFilter} onChange={handleFilterChange} />
    </div>
  )
}

const PersonForm = ({ formsubmit, newName, nameInputChange, newNumber, numberInputChange }) => {
  return (
    <div>
      <h2>Add new</h2>
      <form onSubmit={formsubmit}>
        <div>
          name: <input value={newName} onChange={nameInputChange} />
        </div>
        <div>
          number: <input value={newNumber} onChange={numberInputChange} />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
    </div>

  )
}

const Persons = ({ personsToShow }) => {
  return (
    <div>
      <h2>Numbers</h2>
      {personsToShow.length === 0 ? <p>No matches</p>
        : (
          <ul>
            {personsToShow.map(person => (
              <Person key={person.name} person={person} />
            ))}
          </ul>
        )}
    </div>

  )
}

const App = () => {
  const [persons, setPersons] = useState([])

  const hook = () => {
    console.log('effect')
    axios
      .get('http://localhost:3001/persons')
      .then(response => {
        console.log(response.data)
        setPersons(response.data)
      })
  }

  useEffect(hook, [])

  const addToServer = (object) => {
    console.log("object on:", object)
    axios
      .post('http://localhost:3001/persons', object)
      .then(response => {
        setPersons(prev => prev.concat(response.data))
      })
  }


  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [newFilter, setNewFilter] = useState('')

  const handleInputChange = (event) => setNewName(event.target.value)
  const handleNumberInputChange = (event) => setNewNumber(event.target.value)
  const handleFilterChange = (event) => setNewFilter(event.target.value)


  const personsToShow = persons.filter(person =>
    person.name.toLowerCase().includes(newFilter.toLowerCase())
  )

  const formSubmit = (event) => {
    event.preventDefault()
    const addPerson = { name: newName, number: newNumber }

    if (persons.some(person => person.name === newName)) {
      alert(`${newName} is already added to phonebook`)
      return
    }
    addToServer(addPerson)
    setNewName('')
    setNewNumber('')
    setNewFilter('')
  }



  return (
    <div>
      <h2>Phonebook</h2>
      <Filter newFilter={newFilter} handleFilterChange={handleFilterChange} />
      <PersonForm
        formsubmit={formSubmit}
        newName={newName}
        nameInputChange={handleInputChange}
        newNumber={newNumber}
        numberInputChange={handleNumberInputChange}
      />
      <Persons personsToShow={personsToShow} />
    </div>
  )
}

export default App