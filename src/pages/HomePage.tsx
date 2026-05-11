import { useEffect, useState, useCallback } from 'react';
import { Person } from '../models/Person';
import { PersonService } from '../services/PersonService';
import { PersonTable } from '../components/PersonTable';
import { PersonForm } from '../components/PersonForm';
import { Filters } from '../components/Filters';
import { Pagination } from '../components/Pagination';

export const HomePage = () => {
  const [persons, setPersons] = useState<Person[]>([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [sortBy, setSortBy] = useState('score');
  const [sortDir, setSortDir] = useState('desc');
  const [countryFilter, setCountryFilter] = useState('');
  const [formData, setFormData] = useState<Partial<Person>>({
    firstName: '', lastName: '', country: '', sportField: '100m', score: 0
  });
  const [editingId, setEditingId] = useState<number | null>(null);

  const loadData = useCallback(async () => {
    try {
      const data = await PersonService.getPersons(page, 5, sortBy, sortDir, countryFilter);
      setPersons(data.content);
      setTotalPages(data.totalPages);
    } catch (err) {
      console.error(err);
    }
  }, [page, sortBy, sortDir, countryFilter]);

  useEffect(() => { loadData(); }, [loadData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await PersonService.updatePerson(editingId, formData);
    } else {
      await PersonService.addPerson(formData);
    }
    setEditingId(null);
    setFormData({ firstName: '', lastName: '', country: '', sportField: '100m', score: 0 });
    loadData();
  };

  const handleEdit = (person: Person) => {
    setEditingId(person.id!);
    setFormData(person);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Kustuta isik?")) {
      await PersonService.deletePerson(id);
      loadData();
    }
  };

  return (
    <div className="container">
      <h1>Kümnevõistluse edetabel</h1>
      
      <PersonForm 
        formData={formData} 
        setFormData={setFormData} 
        onSubmit={handleSubmit} 
        isEditing={!!editingId} 
        onCancel={() => { setEditingId(null); setFormData({}); }}
      />

      <Filters 
        countryFilter={countryFilter} setCountryFilter={setCountryFilter}
        sortBy={sortBy} setSortBy={setSortBy}
        sortDir={sortDir} setSortDir={setSortDir}
      />

      <PersonTable 
        persons={persons} 
        onDelete={handleDelete} 
        onEdit={handleEdit} 
      />

      <Pagination 
        page={page} 
        totalPages={totalPages} 
        setPage={setPage} 
      />
    </div>
  );
};