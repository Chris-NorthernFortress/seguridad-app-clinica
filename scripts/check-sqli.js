// scripts/check-sqli.js — revisión estática de consultas SQL inseguras.
// Busca en app/ patrones de construcción de SQL con entrada del usuario
// concatenada o interpolada (CWE-89, inyección SQL). Cada coincidencia es
// un hallazgo (informe ejecutivo, Prioridad 1, crítica).
// Uso: node scripts/check-sqli.js
const fs = require("fs");
const path = require("path");

const DIR = path.join(__dirname, "..", "app");
const PATRONES = [
  { nombre: "concatenación de variable en SQL", regex: /SELECT.*\+\s*[A-Za-z_$][\w$]*\s*\+/ },
  { nombre: "interpolación ${} en SQL", regex: /SELECT[^`]*`[^`]*\$\{/i },
  { nombre: "entrada req.query en consulta", regex: /req\.query/ }
];

function main() {
  const archivos = fs.readdirSync(DIR).filter((f) => f.endsWith(".js"));
  let hallazgos = 0;

  for (const archivo of archivos) {
    const ruta = path.join(DIR, archivo);
    const lineas = fs.readFileSync(ruta, "utf8").split("\n");
    lineas.forEach((linea, i) => {
      for (const p of PATRONES) {
        if (p.regex.test(linea)) {
          console.log(`HALLAZGO (P1, crítica) ${archivo}:${i + 1} — ${p.nombre}`);
          console.log(`  ${linea.trim()}`);
          hallazgos++;
          break;
        }
      }
    });
  }

  if (hallazgos === 0) {
    console.log("OK: no se detectaron consultas SQL construidas con entrada del usuario.");
  } else {
    console.log(`Total de hallazgos: ${hallazgos}. Ver informe ejecutivo, Prioridad 1.`);
    process.exitCode = 1;
  }
}

main();
