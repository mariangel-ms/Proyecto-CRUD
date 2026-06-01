const express = require("express");
const app = express();

const { infoCursos } = require("./datos/cursos.js");
const PUERTO = 3000;

app.use(express.json());

//Routers
const routerProgramacion = require("./routers/programacion.js");
app.use("/api/cursos/programacion", routerProgramacion); // Se coloca la ruta del router
 
const routerMatematicas = require("./routers/matematicas.js");
app.use("/api/cursos/matematicas", routerMatematicas);

// 3. RUTAS BÁSICAS
app.get("/", (request, response) => {
  response.send("Primera rutaaaa");
});

app.get("/api/cursos", (request, response) => {
  response.send(JSON.stringify(infoCursos));
});

// Inicio del servidor
app.listen(PUERTO, () => {
  console.log("Escuchando en el puerto 3000");
});