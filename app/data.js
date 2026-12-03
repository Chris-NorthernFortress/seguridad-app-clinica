// Datos ficticios de práctica. Ningún dato real de pacientes.
// La capa de datos es simulada para el ejercicio del curso:
// db.js construye la consulta SQL como lo haría contra la base real.
const pacientes = [
  { id: 1, nombre: "Ana López", expediente: "EXP-001", proximaCita: "2026-12-05 09:00" },
  { id: 2, nombre: "Carlos Ruiz", expediente: "EXP-002", proximaCita: "2026-12-05 10:30" },
  { id: 3, nombre: "María Torres", expediente: "EXP-003", proximaCita: "2026-12-06 11:00" },
  { id: 4, nombre: "Jorge Medina", expediente: "EXP-004", proximaCita: "2026-12-06 12:00" },
  { id: 5, nombre: "Lucía Fernández", expediente: "EXP-005", proximaCita: "2026-12-07 09:30" }
];

module.exports = { pacientes };
