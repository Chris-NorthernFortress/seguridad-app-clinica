// db.js — capa de datos de la aplicación clínica (versión PRE-remediación).
// HALLAZGO P1 (crítico, informe ejecutivo 26/11/2026): inyección SQL.
// La consulta se construye concatenando la entrada del usuario directamente
// en el texto SQL, sin filtros ni parámetros. Un atacante puede alterar la
// búsqueda para leer o modificar registros sin permiso (CWE-89).
// Corrección prevista (fecha límite 02/12/2026): reescribir con consultas
// parametrizadas y validar con pruebas automáticas.
const { pacientes } = require("./data");

// Simula la ejecución contra la base: filtra en memoria, pero la consulta
// que se "enviaría" al motor es la que se construye abajo sin sanitizar.
function buscarPaciente(termino) {
  const sql = "SELECT * FROM pacientes WHERE nombre LIKE '%" + termino + "%'";
  console.log("[db] Ejecutando consulta:", sql);

  // Ejecución simulada sobre datos ficticios.
  const lower = String(termino).toLowerCase();
  return pacientes.filter((p) => p.nombre.toLowerCase().includes(lower));
}

module.exports = { buscarPaciente };
