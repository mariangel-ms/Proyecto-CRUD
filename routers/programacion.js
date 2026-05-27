//Importacion
const express = require("express");
const routerProgramacion = express.Router();
routerProgramacion.use(express.json());

const { infoCursos } = require("../datos/cursos.js");
const programacion = infoCursos.programacion;

const { filtrarVistas, encontrarIndice } = require("../funciones.js");

//-------------PETICIONES---------------

//GET
routerProgramacion.get("/:lenguaje", (request, response) => {
  const lenguaje = request.params.lenguaje;
  const resultados = programacion.filter(
    (curso) => curso.lenguaje === lenguaje,
  );

  if (resultados.length === 0) {
    return response.status(404).send(`No se encontraron cursos de ${lenguaje}`);
  }
  return filtrarVistas(request, response, resultados); // Aca llamo la funcion de ordenar vistas
});

routerProgramacion.get("/", (request, response) => {
  response.send(JSON.stringify(programacion));
});

routerProgramacion.get("/:lenguaje/:nivel", (request, response) => {
  const lenguaje = request.params.lenguaje;
  const nivel = request.params.nivel;
  const resultados = programacion.filter(
    (curso) => curso.lenguaje === lenguaje && curso.nivel === nivel,
  );

  if (resultados.length === 0) {
    return response
      .status(404)
      .send(`No se encontraron cursos de ${lenguaje} de nivel ${nivel}`);
  }
  response.send(JSON.stringify(resultados));
});

//POST
routerProgramacion.post("/", (request, response) => {
  let cursoNuevo = request.body;

  //Validar si no esta vacio el curso
  if (!cursoNuevo.id || !cursoNuevo.titulo) {
    return response.status(400).send("Error, datos del curso incompletos.");
  }

  //Ver si el curso que se va agregar tiene el mismo id que otro
  const cursoMismoId = programacion.find((curso) => curso.id == cursoNuevo.id);
  if (cursoMismoId) {
    return response
      .status(400)
      .send(`Error: Ya existe un curso con el ID ${cursoNuevo.id}.`);
  }

  programacion.push(cursoNuevo);
  response.send(JSON.stringify(programacion));
});

//PUT
routerProgramacion.put("/:id", (request, response) => {
  const cursoActualizado = request.body;
  const id = request.params.id;

  //Es para encontrar el indice del objeto
  const indice = encontrarIndice(programacion, id);

  // validacion para ver que pasa si el ID no se encuentra, que respuesta le vamos a dar al cliente
  if (indice < 0) {
    return response
      .status(404)
      .send(
        `Error: No se encontró ningún curso de programación con el ID ${id}`,
      );
  }
  programacion[indice] = cursoActualizado;

  return response.send(JSON.stringify(programacion));
});

//PATCH
routerProgramacion.patch("/:id", (request, response) => {
  const infoActualizada = request.body;
  const id = request.params.id;

  const indice = encontrarIndice(programacion, id);

  if (indice >= 0) {
    const cursoAModificar = programacion[indice];
    Object.assign(cursoAModificar, infoActualizada); //Object.assign sirve para modificar solo ciertas propiedades de un objeto
  }
  response.send(JSON.stringify(programacion));
});

//DELETE
routerProgramacion.delete("/:id", (request, response) => {
  const id = request.params.id;

  const indice = encontrarIndice(programacion, id);

  if (indice >= 0) {
    programacion.splice(indice, 1); //Este metodo lo puedo utilizar para eliminar
  }
  response.send(JSON.stringify(programacion));
});

//Exportar el router
module.exports = routerProgramacion;
