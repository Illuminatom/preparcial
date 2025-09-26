// src/app/authors/new/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthorForm from "../ui/AuthorForm";
import { AuthorFormData } from "../validation/authorSchema";
import { createAuthor } from "../services/autorService";

export default function NewAuthorPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: AuthorFormData) => {
    try {
      setIsSubmitting(true);
      // Hacer la petición al backend
      await createAuthor(data);

      router.push("/authors");
      
    } catch (error) {
      console.error(error);
      alert("Hubo un problema al guardar el autor");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Nuevo Autor</h1>
      <AuthorForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
    </main>
  );
}
