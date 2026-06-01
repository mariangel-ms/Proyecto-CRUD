const express = require("express");
const routerMatematicas = express.Router(); // Crea el router
routerMatematicas.use(express.json()); // Es para convertirlo en un objeto

const { infoCursos } = require("../datos/cursos.js");
const matematicas = infoCursos.matematicas;
const { filtrarVistas, encontrarIndice } = require("../funciones.js");

//GET
routerMatematicas.get("/", (request, response) => {
  response.send(JSON.stringify(matematicas));
});

routerMatematicas.get("/:tema", (request, response) => {
  const tema = request.params.tema;

  const resultados = matematicas.filter((curso) => curso.tema === tema);

  if (resultados.length === 0) {
    return response
      .status(404)
      .send(`No se encontraron curso de matematicas de ${tema}`);
  }
   return filtrarVistas(request, response, resultados); // Aca llamo la funcion de ordenar vistas
  response.send(JSON.stringify(resultados));
});

routerMatematicas.get("/:tema/:nivel", (request, response) => {
  const tema = request.params.tema;
  const nivel = request.params.nivel;
  const resultados = matematicas.filter(
    (curso) => curso.tema === tema && curso.nivel === nivel,
  );

  if (resultados.length === 0) {
    return response
      .status(404)
      .send(`No se encontraron cursos de ${tema} de nivel ${nivel}`);
  }
  response.send(JSON.stringify(resultados));
});

//POST
routerMatematicas.post("/", (request, response) => {
  let cursoNuevo = request.body;

  //Ver si el curso que se va agregar tiene el mismo id que otro
  const cursoMismoId = matematicas.find((curso) => curso.id == cursoNuevo.id);
  if (cursoMismoId) {
    return response
      .status(400)
      .send(`Error: Ya existe un curso con el ID ${cursoNuevo.id}.`);
  }

  matematicas.push(cursoNuevo);
  response.send(JSON.stringify(matematicas));
});

//PUT
routerMatematicas.put("/:id", (request, response) => {
  const cursoActualizado = request.body;
  const id = request.params.id;

  //Es para encontrar el indice del objeto
  const indice = encontrarIndice(matematicas, id);

  if (indice < 0) {
    return response
      .status(404)
      .send(
        `Error: No se encontró ningún curso de matematicas con el ID ${id}`,
      );
  }
  matematicas[indice] = cursoActualizado;

  return response.send(JSON.stringify(matematicas));
});

//PATCH
routerMatematicas.patch("/:id", (request, response) => {
  const infoActualizada = request.body;
  const id = request.params.id;

  const indice = encontrarIndice(matematicas, id);

  if (indice >= 0) {
    const cursoAModificar = matematicas[indice];
    Object.assign(cursoAModificar, infoActualizada); //Object.assign sirve para modificar solo ciertas propiedades de un objeto
  }
  response.send(JSON.stringify(matematicas));
});

//DELETE
routerMatematicas.delete("/:id", (request, response) => {
  const id = request.params.id;

  const indice = encontrarIndice(matematicas, id);

  if (indice >= 0) {
    matematicas.splice(indice, 1); //Este metodo lo puedo utilizar para eliminar
  }
  response.send(JSON.stringify(matematicas));
});

module.exports = routerMatematicas;
