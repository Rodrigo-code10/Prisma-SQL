import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Crear categorías
  const categorias = await prisma.categoria.createMany({
    data: [
      { name: 'Fantasía', description: 'Magia y épica' },
      { name: 'Ciencia Ficción', description: 'Futuro y tecnología' },
      { name: 'Terror', description: 'Miedo' },
      { name: 'Misterio', description: 'Detectives' },
      { name: 'Clásicos', description: 'Historia' },
      { name: 'Programación', description: 'Código' },
    ],
    skipDuplicates: true,
  });

  // Crear libros con relaciones
  await prisma.libro.create({
    data: {
      name: 'El resplandor',
      descripcion: 'Hotel y locura',
      publicacion: '1977',
      autor: 'Stephen King',
      categorias: {
        connect: [{ id: 3 }, { id: 4 }]
      }
    }
  });

  await prisma.libro.create({
    data: {
      name: 'Dune',
      descripcion: 'Arrakis',
      publicacion: '1965',
      autor: 'Frank Herbert',
      categorias: {
        connect: [{ id: 2 }, { id: 1 }]
      }
    }
  });

  await prisma.libro.create({
    data: {
      name: 'Clean Code',
      descripcion: 'Buenas prácticas',
      publicacion: '2008',
      autor: 'Robert C. Martin',
      categorias: {
        connect: [{ id: 6 }]
      }
    }
  });
}

main()
  .then(() => {
    console.log('Seed ejecutado');
  })
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });