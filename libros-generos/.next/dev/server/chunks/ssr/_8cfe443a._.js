module.exports = [
"[project]/lib/prisma.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "prisma",
    ()=>prisma
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs, [project]/node_modules/@prisma/client)");
;
const globalForPrisma = /*TURBOPACK member replacement*/ __turbopack_context__.g;
const prisma = globalForPrisma.prisma ?? new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__["PrismaClient"]({});
if ("TURBOPACK compile-time truthy", 1) globalForPrisma.prisma = prisma;
}),
"[project]/app/libros/actions.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"400fcef404103e7c35c6b59b6cb0ea8bf26dc5a7ce":"insertarLibro","40a020e5e309be29d7e11712946e327ef0e422d99f":"borrarLibro","60a74df662c41682175a9aa703c52cc77105e8b74d":"actualizarLibro"},"",""] */ __turbopack_context__.s([
    "actualizarLibro",
    ()=>actualizarLibro,
    "borrarLibro",
    ()=>borrarLibro,
    "insertarLibro",
    ()=>insertarLibro
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/cache.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
async function borrarLibro(id) {
    try {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].libro.delete({
            where: {
                id
            }
        });
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/libros");
        return {
            success: true
        };
    } catch (error) {
        console.error("No se pudo eliminar el libro " + id);
        return {
            success: false,
            error: "Fallo al borrar"
        };
    }
}
async function actualizarLibro(id, formData) {
    try {
        const categoriaIds = formData.getAll("categorias").map((id)=>parseInt(id));
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].libro.update({
            where: {
                id
            },
            data: {
                name: formData.get('name'),
                autor: formData.get('autor'),
                descripcion: formData.get('descripcion'),
                publicacion: formData.get('publicacion'),
                categorias: {
                    // En MySQL usamos set para reemplazar todas las categorías previas por las nuevas seleccionadas en el formulario
                    set: categoriaIds.map((catId)=>({
                            id: catId
                        }))
                }
            }
        });
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/libros");
        return {
            success: true
        };
    } catch (error) {
        console.error("No se pudo actualizar el libro con id " + id, error);
        return {
            success: false,
            error: "Fallo al actualizar"
        };
    }
}
async function insertarLibro(formData) {
    try {
        const categoriaIds = formData.getAll("categorias").map((id)=>parseInt(id));
        console.log("IDs recibidos en el servidor:", categoriaIds);
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["prisma"].libro.create({
            data: {
                name: formData.get('name'),
                autor: formData.get('autor'),
                descripcion: formData.get('descripcion'),
                publicacion: formData.get('publicacion'),
                categorias: {
                    // Conectamos el libro con categorías ya existentes en la DB
                    connect: categoriaIds.map((catId)=>({
                            id: catId
                        }))
                }
            }
        });
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/libros");
        return {
            success: true
        };
    } catch (error) {
        console.error("No se pudo insertar el libro", error);
        return {
            success: false,
            error: "Fallo al insertar"
        };
    }
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    borrarLibro,
    actualizarLibro,
    insertarLibro
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(borrarLibro, "40a020e5e309be29d7e11712946e327ef0e422d99f", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(actualizarLibro, "60a74df662c41682175a9aa703c52cc77105e8b74d", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(insertarLibro, "400fcef404103e7c35c6b59b6cb0ea8bf26dc5a7ce", null);
}),
"[project]/.next-internal/server/app/libros/[id]/actualizar/page/actions.js { ACTIONS_MODULE0 => \"[project]/app/libros/actions.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$libros$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/libros/actions.ts [app-rsc] (ecmascript)");
;
;
}),
"[project]/.next-internal/server/app/libros/[id]/actualizar/page/actions.js { ACTIONS_MODULE0 => \"[project]/app/libros/actions.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "400fcef404103e7c35c6b59b6cb0ea8bf26dc5a7ce",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$libros$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["insertarLibro"],
    "60a74df662c41682175a9aa703c52cc77105e8b74d",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$libros$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["actualizarLibro"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$next$2d$internal$2f$server$2f$app$2f$libros$2f5b$id$5d2f$actualizar$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$app$2f$libros$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.next-internal/server/app/libros/[id]/actualizar/page/actions.js { ACTIONS_MODULE0 => "[project]/app/libros/actions.ts [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$libros$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/libros/actions.ts [app-rsc] (ecmascript)");
}),
];

//# sourceMappingURL=_8cfe443a._.js.map