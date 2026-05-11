import React from 'react';
import { Person } from '../models/Person';

interface Props {
  formData: Partial<Person>;
  // Kasutame täpset tüüpi any asemel
  setFormData: React.Dispatch<React.SetStateAction<Partial<Person>>>;
  onSubmit: (e: React.FormEvent) => void;
  isEditing: boolean;
  onCancel: () => void;
}

export const PersonForm = ({ formData, setFormData, onSubmit, isEditing, onCancel }: Props) => {
  return (
    <form onSubmit={onSubmit} className="person-form">
      <input 
        placeholder="Eesnimi" 
        value={formData.firstName || ''} 
        onChange={e => setFormData({...formData, firstName: e.target.value})} 
        required 
      />
      <input 
        placeholder="Perekonnanimi" 
        value={formData.lastName || ''} 
        onChange={e => setFormData({...formData, lastName: e.target.value})} 
        required 
      />
      <input 
        placeholder="Riik" 
        value={formData.country || ''} 
        onChange={e => setFormData({...formData, country: e.target.value})} 
        required 
      />
      <select 
        value={formData.sportField || '100m'} 
        onChange={e => setFormData({...formData, sportField: e.target.value})}
      >
        <option value="100m">100m</option>
        <option value="Kaugushüpe">Kaugushüpe</option>
      </select>
      <input 
        type="number" 
        placeholder="Skoor" 
        value={formData.score || ''} 
        onChange={e => setFormData({...formData, score: Number(e.target.value)})} 
        required 
      />
      <button type="submit" className="btn-save">
        {isEditing ? 'Uuenda' : 'Lisa'}
      </button>
      {isEditing && <button type="button" onClick={onCancel}>Tühista</button>}
    </form>
  );
};