import { useState } from 'react'



const App = () => {

  const [persons, setPersons] = useState([
    { name: 'Arto Hellas' }
  ])

  const Person = ({ person }) => {
    return (
      <li>{person.name}</li>
    )
  }

  const [newName, setNewName] = useState('')

  const addName = (event) => {
    event.preventDefault()
    const personObject = { name: newName }
    if (persons.some(obj => obj.name === newName)) {
      alert(`${newName} is already added to phonebook`)
      return
    }
    else {
      setPersons(persons.concat(personObject))
      setNewName('')
    }

  }

  const handleInputChange = (event) => {
    console.log(event.target.value)
    setNewName(event.target.value)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <form onSubmit={addName}>
        <div>
          name: <input value={newName} onChange={handleInputChange} />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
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