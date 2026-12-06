import { Router } from "express";

const tareasRouter = Router();

const tareas = [
    {
        id: 1,
        titulo: "Tarea 1",
        completada: false
    }
];

// Guarda el último ID asignado para que nunca se repita, aunque se borren tareas
let ultimoId = 1;

// GET /tareas -> devuelve la lista completa de tareas
tareasRouter.get("/", (req, res) => {
    res.status(200).json(tareas);
});

// GET /tareas/:id -> devuelve una sola tarea según su ID
tareasRouter.get("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    // Si el ID no se puede convertir a número, respondemos con error 400
    if (isNaN(id)) {
        return res.status(400).json({ mensaje: "El ID debe ser un número válido" });
    }

    const tarea = tareas.find(t => t.id === id);

    if (!tarea) {
        return res.status(404).json({ mensaje: "La tarea no existe" });
    }

    res.status(200).json(tarea);
});

// POST /tareas -> crea una tarea nueva
tareasRouter.post("/", (req, res) => {
    const { titulo } = req.body;

    // Revisamos que el título exista, sea texto y no venga vacío
    if (!titulo || typeof titulo !== "string" || titulo.trim() === "") {
        return res.status(400).json({
            mensaje: "El título es obligatorio y debe ser un texto válido"
        });
    }

    // Aumentamos el contador para obtener el siguiente ID
    ultimoId++;

    const nuevaTarea = {
        id: ultimoId,
        titulo: titulo.trim(),
        completada: false // Toda tarea nueva empieza como pendiente
    };

    tareas.push(nuevaTarea);

    res.status(201).json(nuevaTarea);
});

// PATCH /tareas/:id -> modifica el título y el estado de una tarea
tareasRouter.patch("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { titulo, completada } = req.body;

    if (isNaN(id)) {
        return res.status(400).json({ mensaje: "El ID debe ser un número válido" });
    }

    if (titulo === undefined || completada === undefined || typeof titulo !== "string" || titulo.trim() === "") {
        return res.status(400).json({ mensaje: "El título (texto) y el estado de completada son obligatorios" });
    }

    if (typeof completada !== "boolean") {
        return res.status(400).json({ mensaje: "El estado de completada debe ser un valor booleano (true/false)" });
    }

    const tarea = tareas.find(t => t.id === id);
    if (!tarea) {
        return res.status(404).json({ mensaje: "La tarea no existe" });
    }

    tarea.titulo = titulo.trim();
    tarea.completada = completada;

    res.status(200).json(tarea);
});

// DELETE /tareas/:id -> borra una tarea de la lista
tareasRouter.delete("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({ mensaje: "El ID debe ser un número válido" });
    }

    // Localizamos la posición de la tarea dentro del arreglo
    const indice = tareas.findIndex(t => t.id === id);

    if (indice === -1) {
        return res.status(404).json({ mensaje: "La tarea no existe" });
    }

    // Quitamos la tarea del arreglo con splice y la guardamos para devolverla
    const tareaEliminada = tareas.splice(indice, 1);

    res.status(200).json({
        mensaje: "Tarea eliminada correctamente",
        tarea: tareaEliminada[0]
    });
});

export default tareasRouter;