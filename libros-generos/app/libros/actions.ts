"use server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";


export async function borrarLibro(id: number) { 
  try {
    await prisma.libro.delete({
      where: { id },
    });

    revalidatePath("/libros");
    return { success: true };
  } catch (error) {
    console.error("No se pudo eliminar el libro " + id);
    return { success: false, error: "Fallo al borrar" };
  }
}


export async function actualizarLibro(id: number, formData: FormData) {
  try {
    const categoriaIds = formData.getAll("categorias").map(id => parseInt(id as string));

    await prisma.libro.update({
      where: { id },
      data: {
        name: formData.get('name') as string,
        autor: formData.get('autor') as string,
        descripcion: formData.get('descripcion') as string,
        publicacion: formData.get('publicacion') as string,
        
        categorias: {
            // En MySQL usamos set para reemplazar todas las categorías previas por las nuevas seleccionadas en el formulario
          set: categoriaIds.map(catId => ({ id: catId }))
        } 
      }
    });

    revalidatePath("/libros");
    return { success: true };
  } catch (error) {
    console.error("No se pudo actualizar el libro con id " + id, error);
    return { success: false, error: "Fallo al actualizar" };
  }
}


export async function insertarLibro(formData: FormData) {
  try {
    const categoriaIds = formData.getAll("categorias").map(id => parseInt(id as string));
    console.log("IDs recibidos en el servidor:", categoriaIds);

    await prisma.libro.create({
      data: {
        name: formData.get('name') as string,
        autor: formData.get('autor') as string,
        descripcion: formData.get('descripcion') as string,
        publicacion: formData.get('publicacion') as string,
        
        categorias: {
            // Conectamos el libro con categorías ya existentes en la DB
          connect: categoriaIds.map(catId => ({ id: catId }))
        }
      }
    });

    revalidatePath("/libros");
    return { success: true };
  } catch (error) {
    console.error("No se pudo insertar el libro", error);
    return { success: false, error: "Fallo al insertar" };
  }
}