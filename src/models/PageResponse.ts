import { Person } from '../models/Person';

export interface PageResponse {
  content: Person[];
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
}