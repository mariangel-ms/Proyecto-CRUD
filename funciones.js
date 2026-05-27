
const filtrarVistas = (request, response, resultados) => {
    if (request.query.ordenar === "vistas") {
        return response.send(
            JSON.stringify(resultados.sort((a, b) => b.vistas - a.vistas))
        );
    }
    // Si no hay query, enviamos los resultados tal cual
    return response.send(JSON.stringify(resultados));
};

const encontrarIndice = (array, id) => {
    return array.findIndex((curso) => curso.id == id);
};

module.exports = {
    filtrarVistas,
    encontrarIndice
};