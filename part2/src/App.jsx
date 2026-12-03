import { useState, useEffect } from 'react'
import personsService from './services/persons'
import Filter from './Filter'
import PersonForm from './PersonForm'
import Persons from './Persons'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [notification, setNotification] = useState(null)

  useEffect(() => {
    personsService
      .getAll()
      .then(initialPersons => {
        setPersons(initialPersons)
      })
      .catch(() => {
        setNotification({
          type: 'error',
          message: 'Could not load the phonebook from the server',
        })
      })
  }, [])

  useEffect(() => {
    if (!notification) {
      return
    }

    const timeoutId = setTimeout(() => setNotification(null), 5000)
    return () => clearTimeout(timeoutId)
  }, [notification])

  const addPerson = (event) => {
    event.preventDefault()

    const personToUpdate = persons.find(person => person.name === newName)

    if (personToUpdate) {
      const replace = window.confirm(
        `${personToUpdate.name} is already added to phonebook, replace the old number with a new one?`
      )

      if (!replace) {
        return
      }

      const changedPerson = { ...personToUpdate, number: newNumber }
      personsService
        .update(personToUpdate.id, changedPerson)
        .then(returnedPerson => {
          setPersons(currentPersons =>
            currentPersons.map(person =>
              person.id === returnedPerson.id ? returnedPerson : person
            )
          )
          setNotification({
            type: 'success',
            message: `Changed ${returnedPerson.name}'s number`,
          })
          setNewName('')
          setNewNumber('')
        })
        .catch(error => {
          const message = error.response?.status === 404
            ? `${personToUpdate.name} has already been removed from the server`
            : `Could not update ${personToUpdate.name} on the server`
          setNotification({ type: 'error', message })
        })
      return
    }

    personsService
      .create({ name: newName, number: newNumber })
      .then(returnedPerson => {
        setPersons(persons.concat(returnedPerson))
        setNotification({
          type: 'success',
          message: `Added ${returnedPerson.name}`,
        })
        setNewName('')
        setNewNumber('')
      })
      .catch(() => {
        setNotification({
          type: 'error',
          message: 'Could not add the person to the server',
        })
      })
  }

  const deletePerson = person => {
    if (window.confirm(`Delete ${person.name}?`)) {
      personsService
        .remove(person.id)
        .then(() => {
          setPersons(currentPersons =>
            currentPersons.filter(existingPerson => existingPerson.id !== person.id)
          )
          setNotification({
            type: 'success',
            message: `Deleted ${person.name}`,
          })
        })
        .catch(() => {
          setNotification({
            type: 'error',
            message: `Could not delete ${person.name} from the server`,
          })
        })
    }
  }

  return (
    <div>
      <h2>Phonebook</h2>
      {notification && (
        <div
          role={notification.type === 'error' ? 'alert' : 'status'}
          style={{
            color: notification.type === 'error' ? 'red' : 'green',
            background: 'lightgrey',
            border: `2px solid ${notification.type === 'error' ? 'red' : 'green'}`,
            borderRadius: '5px',
            fontSize: '20px',
            marginBottom: '10px',
            padding: '10px',
          }}
        >
          {notification.message}
        </div>
      )}
      <Filter filter={filter} onFilterChange={setFilter} />

      <h3>add a new</h3>
      <PersonForm 
        newName={newName}
        newNumber={newNumber}
        onNameChange={setNewName}
        onNumberChange={setNewNumber}
        onSubmit={addPerson}
      />

      <h3>Numbers</h3>
      <Persons persons={persons} filter={filter} onDelete={deletePerson} />
    </div>
  )

}

export default App