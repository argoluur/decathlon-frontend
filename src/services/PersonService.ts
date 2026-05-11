import { Person } from '../models/Person';
import { PageResponse } from '../models/PageResponse';

const API_URL = "http://localhost:8080/persons";

export const PersonService = {
  getPersons: async (page: number, size: number, sort: string, dir: string, country: string): Promise<PageResponse> => {
    const url = `${API_URL}?page=${page}&size=${size}&sort=${sort}&dir=${dir}&country=${country}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Viga andmete laadimisel");
    return response.json();
  },

  addPerson: async (person: Partial<Person>): Promise<Person> => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(person)
    });
    return response.json();
  },

  deletePerson: async (id: number): Promise<void> => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  },

  updatePerson: async (id: number, person: Partial<Person>): Promise<Person> => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(person)
    });
    return response.json();
  }
};