"use client";

import Link from "next/link";
import AuthorForm from "@/modules/authors/ui/AuthorForm"
import {AuthorFormData} from "@/modules/authors/validation/authorSchema" 

export default function NewAuthorPage() {
  const handleSubmit = async (data: AuthorFormData) => {
    console.log("Autor creado:", data);
    // aquí iría la llamada a tu API
  };

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Crear Autor</h1>

      <AuthorForm onSubmit={handleSubmit} isSubmitting={false} />

      <Link
        href="../authors"
        className="mt-4 inline-block px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
      >
        Volver a la lista
      </Link>
    </main>
  );
}
