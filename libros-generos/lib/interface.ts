export interface Categoria {
    id: number;
    name: string;
    description: string; 
}

export interface Libro {
    id: number;
    name: string;
    descripcion: string;
    publicacion: string;
    autor: string;
    categorias: Categoria[];
}