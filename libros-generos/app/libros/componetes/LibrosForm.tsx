"use client"

import { useRouter } from "next/navigation"
import { useTransition } from "react";
import { actualizarLibro, insertarLibro } from "../actions"; 
import { Categoria, Libro } from "@/lib/interface";

export default function LibroForm({
    categorias,
    initialLibro
}: {
    categorias: Categoria[],
    initialLibro?: Libro
}) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const isEditing = !!initialLibro;

    async function handleSubmit(formData: FormData) {
        startTransition(async () => {
            let result;
            if (isEditing && initialLibro) {
                // Pasamos el ID como número 
                result = await actualizarLibro(initialLibro.id, formData);
            } else {
                result = await insertarLibro(formData);
            }

            if (result.success) {
                router.push("/libros"); // Ruta listado de libros
            } else {
                alert(result.error);
            }
        });
    }

    return (
        <form action={handleSubmit} className="space-y-6">
            <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                    <div className="col-span-2">
                        <label htmlFor="name" className="block font-medium text-slate-300">Título del Libro</label>
                        <input
                            type="text" name="name" id="name" required
                            defaultValue={initialLibro?.name || ""}
                            className="mt-1 block w-full rounded-md bg-slate-900 border-slate-600 text-white p-2.5"
                        />
                    </div>

                    <div className="col-span-1">
                        <label htmlFor="autor" className="block font-medium text-slate-300">Autor</label>
                        <input
                            type="text" name="autor" id="autor" required
                            defaultValue={initialLibro?.autor || ""}
                            className="mt-1 block w-full rounded-md bg-slate-900 border-slate-600 text-white p-2.5"
                        />
                    </div>

                    <div className="col-span-1">
                        <label htmlFor="publicacion" className="block font-medium text-slate-300">Año de Publicación</label>
                        <input
                            type="text" name="publicacion" id="publicacion" required
                            defaultValue={initialLibro?.publicacion || ""}
                            className="mt-1 block w-full rounded-md bg-slate-900 border-slate-600 text-white p-2.5"
                        />
                    </div>

                    <div className="col-span-2">
                        <label htmlFor="descripcion" className="block font-medium text-slate-300">Descripción</label>
                        <textarea
                            name="descripcion" id="descripcion" rows={3} required
                            defaultValue={initialLibro?.descripcion || ""}
                            className="mt-1 block w-full rounded-md bg-slate-900 border-slate-600 text-white p-2.5"
                        />
                    </div>

                    <div className="col-span-2 mt-4">
                        <h3 className="font-medium text-slate-300 mb-3">Categorías</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {categorias.map((cat) => (
                                <div key={cat.id} className="relative flex items-start">
                                    <div className="flex h-5 items-center">
                                        <input
                                            id={`cat-${cat.id}`}
                                            name="categorias" 
                                            value={cat.id}
                                            type="checkbox"
                                            defaultChecked={initialLibro?.categorias.some(c => c.id === cat.id)}
                                            className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-blue-600"
                                        />
                                    </div>
                                    <div className="ml-3">
                                        <label htmlFor={`cat-${cat.id}`} className="font-medium text-slate-400">
                                            {cat.name}
                                        </label>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="col-span-2 flex items-center justify-end gap-x-6 mt-6">
                        <button
                            type="button"
                            onClick={() => router.back()}
                            className="font-medium text-slate-400 hover:text-white transition-colors"
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            disabled={isPending}
                            className={`px-6 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors ${
                                isPending ? "opacity-50 cursor-not-allowed" : ""
                            }`}
                        >
                            {isPending ? "Guardando..." : isEditing ? "Actualizar Libro" : "Crear Libro"}
                        </button>
                    </div>
                </div>
            </div>
        </form>
    )
}