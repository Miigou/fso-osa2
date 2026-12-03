import Person from './Person'

const Persons = ({ persons, filter, onDelete }) => {
  const filteredPersons = persons.filter(person =>
    person.name.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div>
      {filteredPersons.map(person => (
        <Person
          key={person.id}
          person={person}
          onDelete={() => onDelete(person)}
        />
      ))}
    </div>
  )
}

export default Persons
