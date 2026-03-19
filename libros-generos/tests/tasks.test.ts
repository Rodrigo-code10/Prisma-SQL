import { test, expect } from '@playwright/test';

test.describe.serial('Gestión de Libros (CRUD)', () => {
    
    // Limpieza inicial: Se ejecuta UNA SOLA VEZ antes de empezar toda la suite.
    
    test.beforeAll(async ({ browser }) => {
        const page = await browser.newPage();
        await page.goto('http://localhost:3000/libros');
        await page.waitForLoadState('networkidle');

        // Escuchar y ACEPTAR todos los diálogos de confirmación automáticamente durante la limpieza
        page.on('dialog', async dialog => await dialog.accept());

        const deleteButtons = page.getByRole('button', { name: 'Eliminar' });
        const count = await deleteButtons.count();

        for (let i = 0; i < count; i++) {
            await deleteButtons.first().click();
            await page.waitForTimeout(300); // Pequeña espera para que la UI se actualice
        }
        await page.close();
    });
    
    // Datos de prueba constantes para usar en todas las pruebas
    const libroPrueba = {
        titulo: 'El Quijote Moderno',
        autor: 'Miguel de Cervantes',
        anio: '2026',
        descripcion: 'Una adaptación moderna de la obra clásica.',
        categoria: 'Clásicos'
    };

      
    test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:3000/libros');
    });

    test("INSERTAR un libro", async ({ page }) => {
        // Clic en añadir
        await page.getByRole('link', { name: '+ Añadir Libro' }).click();

        // Llenar el formulario usando getByLabel (asumiendo que los textos funcionan como labels)
        await page.getByLabel('Título del Libro').fill(libroPrueba.titulo);
        await page.getByLabel('Autor').fill(libroPrueba.autor);
        await page.getByLabel('Año de Publicación').fill(libroPrueba.anio);
        await page.getByLabel('Descripción').fill(libroPrueba.descripcion);

        // Marcar el checkbox de la categoría "Clásicos"
        await page.getByLabel(libroPrueba.categoria).check();

        // Clic en el botón para crear
        await page.getByRole('button', { name: 'Crear Libro' }).click();

        await expect(page.getByText(libroPrueba.titulo)).toBeVisible();
    });

    test("VER el libro insertado", async ({ page }) => {
        // Buscamos la fila exacta que contenga el título de nuestro libro
        const filaLibro = page.locator('tr', { hasText: libroPrueba.titulo });
        
        // Verificamos que contenga los datos correctos
        await expect(filaLibro).toBeVisible();
        await expect(filaLibro).toContainText(libroPrueba.autor);
        await expect(filaLibro).toContainText(libroPrueba.anio);
        await expect(filaLibro).toContainText(libroPrueba.descripcion);
        await expect(filaLibro).toContainText(libroPrueba.categoria);
    });

    test("EDITAR un libro", async ({ page }) => {
        
        const filaLibro = page.locator('tr', { hasText: libroPrueba.titulo });
        await filaLibro.getByRole('link', { name: 'Editar' }).click();

        // Modificamos el año de publicación
        const nuevoAnio = '2027';
        await page.getByLabel('Año de Publicación').fill(nuevoAnio);
        
        // Guardamos los cambios
        await page.getByRole('button', { name: 'Actualizar Libro' }).click();

        // Validamos que el cambio se refleje en la tabla
        const filaActualizada = page.locator('tr', { hasText: libroPrueba.titulo });
        await expect(filaActualizada).toContainText(nuevoAnio);
    });

    test("ELIMINAR un libro", async ({ page }) => {
        //Configurar Playwright para que ACEPTE el diálogo de confirmación
        page.once('dialog', async dialog => {
            await dialog.accept();
        });

        const filaLibro = page.locator('tr', { hasText: libroPrueba.titulo });
        await filaLibro.getByRole('button', { name: 'Eliminar' }).click();

        //Validar que el libro ya no existe
        await expect(page.getByText(libroPrueba.titulo)).not.toBeVisible();
    });

});