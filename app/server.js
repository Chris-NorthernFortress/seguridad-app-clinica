// server.js — portal web de la clínica (versión PRE-remediación).
// Aplicación de práctica para el curso. Datos ficticios, sin datos reales.
//
// HALLAZGO P3 (medio, informe ejecutivo 26/11/2026): el portal no envía
// encabezados de protección del navegador (X-Frame-Options,
// Content-Security-Policy, X-Content-Type-Options, Strict-Transport-Security).
// Sin ellos, la pantalla del portal puede ser suplantada y una sesión activa
// interceptada (clickjacking / robo de sesión).
// Corrección prevista (fecha límite 16/12/2026): activar las reglas de
// protección en la configuración del portal.
const express = require("express");
const _ = require("lodash");
const minimist = require("minimist");
const { buscarPaciente } = require("./db");

const args = minimist(process.argv.slice(2), { default: { port: 3000 } });
const app = express();
const PORT = args.port;

// Portal principal: lista de próximas citas (ordenada con lodash).
app.get("/", (req, res) => {
  const { pacientes } = require("./data");
  const ordenadas = _.orderBy(pacientes, ["proximaCita"], ["asc"]);
  const filas = ordenadas
    .map((p) => `<li>${p.nombre} — ${p.expediente} — ${p.proximaCita}</li>`)
    .join("");
  res.send(
    "<h1>Portal de la Clínica (práctica)</h1>" +
      "<p>Próximas citas:</p><ul>" +
      filas +
      "</ul>"
  );
});

// Búsqueda de pacientes por nombre. La entrada viaja sin filtrar a db.js.
app.get("/pacientes", (req, res) => {
  const termino = req.query.buscar || "";
  const resultados = buscarPaciente(termino);
  res.json(resultados);
});

app.listen(PORT, () => {
  console.log(`Portal de la clínica (práctica) en http://localhost:${PORT}`);
});
