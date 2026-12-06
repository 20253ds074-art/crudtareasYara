import express from "express";
import cors from "cors";
// Traemos el router de tareas; ojo con poner la extensión .js en la ruta, si falta Node lanza un error al importar
import tareasRouter from "./service/TareaService.js"; // El archivo está dentro de la carpeta service; al ser export default podemos nombrarlo como queramos (aquí tareasRouter)

const app = express();

// Habilitamos CORS para aceptar peticiones de otros orígenes
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hola mundo desde mi proyecto express");
});

app.use("/tareas", tareasRouter); // Montamos el router en la ruta base /tareas, así todas sus rutas cuelgan de ahí



export default app;
