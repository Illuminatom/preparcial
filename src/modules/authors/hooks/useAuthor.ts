import { Autor, fectchMockAuthors } from "@/modules/authors/services/author";
import { useEffect, useState } from "react";

export function useAuthor() {
  const [authors, setAuthors] = useState<Autor[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadServices = async () => {
      try {
        const data = await fectchMockAuthors();
        setAuthors(data);
      } catch {
        setError(
          "No se pudieron cargar los autores. Por favor, intente más tarde."
        );
      } finally {
        setIsLoading(false);
      }
    };

    loadServices();
  }, []);

  return {authors, isLoading, error};
}