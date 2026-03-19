import { prisma } from "@/lib/prisma";
import LibrosForm from "../componetes/LibrosForm";

export default async function NewLibroPage() {
    const categorias = await prisma.categoria.findMany();

    console.log("Categorías cargadas:", categorias);

    return (
      <div className="flex flex-col items-center min-h-screen bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-3xl space-y-8">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-white mb-2">
                        Añadir Nuevo Libro
                    </h2>
                    <p className="text-slate-400">
                        Ingresa los detalles del libro y selecciona sus géneros o categorías.
                    </p>
                </div>

                <LibrosForm categorias={categorias} />
            </div>
        </div>
    );
}