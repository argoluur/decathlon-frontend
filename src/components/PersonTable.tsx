import { Person } from '../models/Person';

interface Props {
  persons: Person[];
  onDelete: (id: number) => void;
  onEdit: (person: Person) => void;
}

export const PersonTable = ({ persons, onDelete, onEdit }: Props) => {
  return (
    <table className="person-table">
      <thead>
        <tr>
          <th>Nimi</th>
          <th>Riik</th>
          <th>Ala</th>
          <th>Tulemus</th>
          <th>Punktid</th>
          <th>Tegevused</th>
        </tr>
      </thead>
      <tbody>
        {persons.map((person) => (
          <tr key={person.id}>
            <td>{person.firstName} {person.lastName}</td>
            <td>{person.country}</td>
            <td>{person.sportField}</td>
            <td>{person.score}</td>
            <td><strong>{person.points}</strong></td>
            <td>
              <button onClick={() => onEdit(person)}>Muuda</button>
              <button onClick={() => onDelete(person.id!)} className="btn-delete">Kustuta</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};