import { Libro } from '@/lib/interface';
import Link from 'next/link';
import DeleteButton from './DeleteButton'; 


export default function LibroTable({ libros }: { libros: Libro[] }) {
  return (
    <div className="bg-slate-800/50 rounded-lg overflow-x-auto shadow-xl border border-slate-700">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-slate-700/50">
          <tr className="border-b border-slate-600">
            <th className="px-6 py-4 font-semibold text-slate-200">Título</th>
            <th className="px-6 py-4 font-semibold text-slate-200">Autor</th>
            <th className="px-6 py-4 font-semibold text-slate-200">Publicación</th>
            <th className="px-6 py-4 font-semibold text-slate-200">Descripcion</th>
            <th className="px-6 py-4 font-semibold text-slate-200">Categorías</th>
            <th className="px-6 py-4 font-semibold text-slate-200 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-700">
          {libros.map((libro) => (
            <tr key={libro.id} className="hover:bg-slate-700/30 transition-colors">
              <td className="px-6 py-4 font-medium text-blue-400">{libro.name}</td>
              <td className="px-6 py-4 text-slate-300">{libro.autor}</td>
              <td className="px-6 py-4 text-slate-300">{libro.publicacion}</td>
              <td className="px-6 py-4 text-slate-300">{libro.descripcion}</td>

              <td className="px-6 py-4">
                <div className="flex flex-wrap gap-1">
                  {libro.categorias && libro.categorias.length > 0 ? (
                    libro.categorias.map((cat) => (
                      <span 
                        key={cat.id} 
                        className="px-2 py-0.5 bg-slate-900 text-slate-400 rounded-full text-xs border border-slate-600"
                      >
                        {cat.name}
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-500 italic text-xs">Sin categorías</span>
                  )}
                </div>
              </td>

              <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-3">
                  <Link
                    href={`/libros/${libro.id}/actualizar`}
                    className="text-blue-400 hover:text-blue-300 font-medium transition"
                  >
                    Editar
                  </Link>
                  <DeleteButton id={libro.id} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {libros.length === 0 && (
        <div className="p-10 text-center text-slate-500">
          No hay libros registrados en la base de datos.
        </div>
      )}
    </div>
  );
}