import { Component, useState, useEffect } from 'react'
import databaseservice from './services/databaseservice'
import Notification from './components/Notification'


const Person = ({ person, onDelete }) => (
  <li>
    {person.name} {person.number}
    <button onClick={() => onDelete(person.id, person.name)}>delete</button>
  </li>
)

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

const Persons = ({ personsToShow, onDelete }) => {
  return (
    <div>
      <h2>Numbers</h2>
      {personsToShow.length === 0 ? <p>No matches</p>
        : (
          <ul>
            {personsToShow.map(person => (
              <Person key={person.name} person={person} onDelete={onDelete} />
            ))}
          </ul>
        )}
    </div>

  )
}

const App = () => {
  const [persons, setPersons] = useState([])


  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [newFilter, setNewFilter] = useState('')
  const [errorMessage, setErrorMessage] = useState('some error happened...')

  const personsToShow = persons.filter(person =>
    person.name.toLowerCase().includes(newFilter.toLowerCase())
  )

  const handleInputChange = (event) => setNewName(event.target.value)
  const handleNumberInputChange = (event) => setNewNumber(event.target.value)
  const handleFilterChange = (event) => setNewFilter(event.target.value)


  const getPersonList = () => {
    databaseservice
      .getAll()
      .then(data => {
        setPersons(data)
      })
  }

  useEffect(getPersonList, [])

  const removePerson = (id, name) => {
    if (window.confirm(`Delete ${name}?`)) {
      databaseservice
        .deleteObject(id)
        .then(() => {
          setPersons(prev => prev.filter(person => person.id !== id))
        })
    }
  }
  const addPerson = (person) => {
    databaseservice.create(person)
      .then(data => {
        setPersons(prev => prev.concat(data))
        setNewName('')
        setNewNumber('')
        setNewFilter('')

        setErrorMessage(
          `'${person.name}' was added`
        )
        setTimeout(() => {
          setErrorMessage(null)
        }, 3000)
      })
  }

  const updateInfo = (id, replaceObject) => {
    databaseservice.update(id, replaceObject)
    .then(data => {
      setPersons(prev => prev.map(person => person.id === id ? data : person))
      setNewName('')
      setNewNumber('')
      setNewFilter('')
    })
  }


 const formSubmit = (event) => {
  event.preventDefault()
  const personObject = { name: newName, number: newNumber }

  const existingPerson = persons.find(person => person.name === newName)

  if (existingPerson) {
    if (window.confirm(`${newName} is already added. Do you want to replace the info?`)) {
      updateInfo(existingPerson.id, personObject)
    }
    return
  }
  addPerson(personObject)
}



  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={errorMessage} />
      
      <Filter newFilter={newFilter} handleFilterChange={handleFilterChange} />
      <PersonForm
        formsubmit={formSubmit}
        newName={newName}
        nameInputChange={handleInputChange}
        newNumber={newNumber}
        numberInputChange={handleNumberInputChange}
      />
      <Persons personsToShow={personsToShow} onDelete={removePerson} />
    </div>
  )
}

export default App