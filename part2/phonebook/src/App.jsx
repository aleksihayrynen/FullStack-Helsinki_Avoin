import { Component, useState, useEffect } from 'react'
import axios from 'axios'

const Person = ({ person }) => <li>{person.name} {person.number}</li>

const Filter = ({ filter, handleFilterChange }) => {
  return (
    <div>
      filter shown with <input value={filter} onChange={handleFilterChange} />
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
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456' },
    { name: 'Ada Lovelace', number: '39-44-5323523' },
    { name: 'Dan Abramov', number: '12-43-234345' },
    { name: 'Mary Poppendieck', number: '39-23-6423122' }
  ])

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

    if (persons.some(person => person.name === newName)) {
      alert(`${newName} is already added to phonebook`)
      return
    }

    setPersons(persons.concat({ name: newName, number: newNumber }))
    setNewName('')
    setNewNumber('')
    setNewFilter('')
  }



  return (
    <div>
      <h2>Phonebook</h2>
      <Filter newFilter={newFilter} handleFilterChange={handleFilterChange} ></Filter>
      <PersonForm
        formsubmit={formSubmit}
        newName={newName}
        nameInputChange={handleInputChange}
        newNumber={newNumber}
        numberInputChange={handleNumberInputChange} >
      </PersonForm>
      <Persons personsToShow={personsToShow}></Persons>
    </div>
  )
}

export default App