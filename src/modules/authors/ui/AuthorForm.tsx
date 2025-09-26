"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  authorSchema,
  AuthorFormData,
} from "../validation/authorSchema";

interface AuthorFormProps {
  onSubmit: SubmitHandler<AuthorFormData>;
  defaultValues?: AuthorFormData;
  isSubmitting: boolean;
}

export default function AuthorForm({onSubmit,  defaultValues,  isSubmitting,}: AuthorFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthorFormData>({
    resolver: zodResolver(authorSchema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-md">
      {/* Nombre */}
      <div>
        <label className="block font-medium">Nombre</label>
        <input
          type="text"
          {...register("name")}
          className="w-full border p-2 rounded"
          placeholder="Ej: Gabriel García Márquez"
        />
        {errors.name && (
          <p className="text-red-500 text-sm">{errors.name.message}</p>
        )}
      </div>

      {/* Descripción */}
      <div>
        <label className="block font-medium">Descripción</label>
        <textarea
          {...register("description")}
          className="w-full border p-2 rounded"
          placeholder="Breve biografía..."
        />
        {errors.description && (
          <p className="text-red-500 text-sm">{errors.description.message}</p>
        )}
      </div>

      {/* Fecha de nacimiento */}
      <div>
        <label className="block font-medium">Fecha de nacimiento</label>
        <input
          type="text"
          {...register("birthDate")}
          className="w-full border p-2 rounded"
          placeholder="DD/MM/AAAA"
        />
        {errors.birthDate && (
          <p className="text-red-500 text-sm">{errors.birthDate.message}</p>
        )}
      </div>

      {/* Imagen */}
      <div>
        <label className="block font-medium">Imagen (URL)</label>
        <input
          type="text"
          {...register("image")}
          className="w-full border p-2 rounded"
          placeholder="https://example.com/autor.jpg"
        />
        {errors.image && (
          <p className="text-red-500 text-sm">{errors.image.message}</p>
        )}
      </div>

      {/* Botón de submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {isSubmitting ? "Guardando..." : "Guardar"}
      </button>
    </form>
  );
}
