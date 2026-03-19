import { prisma } from "@/lib/prisma";
import Link from 'next/link';
import LibroTable from "./componetes/LibrosTable";

export default async function LibrosPage() {
  //Traemos los libros e INCLUIMOS sus categorías en la misma consulta
  const libros = await prisma.libro.findMany({
    include: {
      categorias: true
    }
  });

  return (
    <div className="flex flex-col items-center min-h-screen bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl space-y-6">

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              Biblioteca Digital
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Gestiona tu colección de libros y géneros
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              href="/libros/new"
              className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-colors"
            >
              + Añadir Libro
            </Link>
          </div>
        </div>

        <LibroTable libros={libros} />

      </div>
    </div>
  );
}