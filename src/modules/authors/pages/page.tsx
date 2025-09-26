"use client";

import React from "react";
import CartaAutor from "./CartaAutor";
import { useAuthor } from "@/modules/authors/hooks/useAuthor";


export default function AuthorsPage() {
  const {authors, isLoading, error} = useAuthor();
  if (isLoading) {
    return <div className="text-center p-8">Cargando Autores...</div>;
  }

  if (error) {
    return <div className="text-center p-8 text-red-500">{error}</div>;
  }
  
  return (
      <div className="container pt-10">

        <h1 className="text-5xl font-bold">Autores</h1>

        <div className="grid grid-col-1 size-6 gap-10">
            {authors.map(author => (
                <div key={author.id}>
                    <CartaAutor
                        id={author.id}
                        name={author.name}
                        image={author.image}
                        birthDate={author.birthDate}
                        description={author.description}
                        />    
                </div>
            ))}
        </div>
        </div>
    )
    
}
