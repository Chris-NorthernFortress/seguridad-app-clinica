// scripts/check-headers.js — revisión automatizada de encabezados de seguridad.
// Levanta el portal en un puerto temporal (o usa --url) y verifica que
// responda con los controles de resguardo del navegador. Cada encabezado
// ausente es un hallazgo (informe ejecutivo, Prioridad 3, medio).
// Uso: node scripts/check-headers.js [--url http://localhost:3000] [--port 3000]
const http = require("http");
const { spawn } = require("child_process");

const ESPERADOS = [
  "strict-transport-security",
  "x-content-type-options",
  "x-frame-options",
  "content-security-policy",
  "referrer-policy",
  "permissions-policy"
];

function revisar(url) {
  return new Promise((resolve, reject) => {
    http
      .get(url, (res) => {
        const presentes = Object.keys(res.headers).map((h) => h.toLowerCase());
        const faltantes = ESPERADOS.filter((h) => !presentes.includes(h));
        resolve({ status: res.statusCode, presentes, faltantes });
      })
      .on("error", reject);
  });
}

async function main() {
  const args = process.argv.slice(2);
  const urlArg = args.find((a) => a.startsWith("--url="));
  const portArg = args.find((a) => a.startsWith("--port="));
  const port = portArg ? Number(portArg.split("=")[1]) : 3000;
  const url = urlArg ? urlArg.split("=")[1] : `http://localhost:${port}/`;

  let server = null;
  if (!urlArg) {
    server = spawn("node", ["app/server.js", "--port", String(port)], {
      stdio: "ignore"
    });
    await new Promise((r) => setTimeout(r, 1500));
  }

  try {
    const r = await revisar(url);
    console.log(`URL revisada: ${url} (HTTP ${r.status})`);
    console.log(`Encabezados presentes: ${r.presentes.join(", ") || "ninguno"}`);
    if (r.faltantes.length === 0) {
      console.log("OK: todos los encabezados de protección están presentes.");
    } else {
      console.log(`HALLAZGO (P3, medio): faltan ${r.faltantes.length} encabezados:`);
      r.faltantes.forEach((h) => console.log(`  - ${h}`));
      process.exitCode = 1;
    }
  } finally {
    if (server) server.kill();
  }
}

main().catch((e) => {
  console.error("No se pudo revisar el portal:", e.message);
  process.exit(2);
});
