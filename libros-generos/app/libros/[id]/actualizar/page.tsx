import { prisma } from '@/lib/prisma';
import { notFound } from "next/navigation";

import { Libro, Categoria } from "@/lib/interface";
import LibrosForm from '../../componetes/LibrosForm';

export default async function EditBookPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const urlParams = await params;
  const id = parseInt(urlParams.id);


  const [libro, categorias] = await Promise.all([
    prisma.libro.findUnique({
      where: { id },
      include: {
        categorias: true 
      }
    }),
    prisma.categoria.findMany()
  ]);

  if (!libro) {
    notFound();
  }

  return (
    <div className="flex flex-col items-center min-h-screen bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-3xl space-y-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-2">
            Editar Libro
          </h2>
          <p className="text-slate-400">
            Modifica la información de <strong>{libro.name}</strong> y gestiona sus categorías.
          </p>
        </div>

        <LibrosForm 
          categorias={categorias as Categoria[]} 
          initialLibro={libro as Libro} 
        />
      </div>
    </div>
  );
}