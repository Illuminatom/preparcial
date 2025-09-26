import { fetcher } from "@/shared/services/http";

export interface Editorial {
  id: number;
  name: string;
}

export interface Organization {
  id: number;
  name: string;
  tipo: string;
}

export interface Book {
  id: number;
  name: string;
  isbn: string;
  image: string;
  publishingDate: string;
  description: string;
  editorial: Editorial;
}

export interface Prize {
  id: number;
  premiationDate: string;
  name: string;
  description: string;
  organization: Organization;
}

export interface Autor{
    id: number;
    birthDate: string;
    name: string;
    description: string;
    image: string;
    books: Book[];
    prizes: Prize[];
}

export const fectchMockAuthors = (): Promise<Autor[]> => {
  
  // We simulate the asynchrony of a network call
  return fetcher<Autor[]>("/authors");
};