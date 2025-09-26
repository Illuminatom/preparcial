// src/app/author/[authorId]/edit/page.tsx
export default async function EditAuthor({
  params,
}: {
  params: { authorId: string };
}) {
  const { authorId } = params;

  return (
    <main className="container mx-auto p-8">
      <h1 className="text-3xl font-bold">
        Edición de Autor con ID: {authorId}
      </h1>
      {/* Form here */}
    </main>
  );
}