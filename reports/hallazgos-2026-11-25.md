# Historial de hallazgos — revisión automatizada del 25 de noviembre de 2026

Flujo automatizado de seguridad de la aplicación clínica
(`.github/workflows/security-scan.yml`). Los hallazgos de esta revisión son
la base del informe ejecutivo del 26/11/2026
(`docs/Informe_Ejecutivo_Seguridad_App_Clinica.pdf`).

## Resumen

| Prioridad | Riesgo | Severidad | Estado | Fecha límite |
|---|---|---|---|---|
| 1 | Acceso no autorizado a la base de datos (inyección SQL, CWE-89) | Crítica | Abierto | 02/12/2026 |
| 2 | Componentes desactualizados (lodash y minimist) | Alta | Abierto | 09/12/2026 |
| 3 | Protección insuficiente de sesión y pantalla (encabezados) | Media | Abierto | 16/12/2026 |

## Prioridad 1 (crítica): inyección SQL en el módulo principal

- **Evidencia:** `reports/sqli-2026-11-25.md`.
- **Ubicación:** `app/db.js:13` — la consulta se construye concatenando la
  entrada del usuario (`"SELECT * FROM pacientes WHERE nombre LIKE '%" + termino + "%'"`);
  la entrada llega sin filtrar desde `app/server.js:37` (`req.query.buscar`).
- **Impacto:** un atacante externo podría descargar, alterar o borrar
  expedientes clínicos, historiales médicos y datos personales de los
  pacientes.
- **Corrección:** reescribir las consultas del módulo principal usando
  consultas parametrizadas y validar con pruebas automáticas.
  Responsable: Líder de Desarrollo Web.

## Prioridad 2 (alta): lodash y minimist desactualizados

- **Evidencia:** `reports/dependencias-2026-11-25.md` y `app/package-lock.json`.
- **lodash 4.17.15:** CVE-2020-8203 y CVE-2020-7608 (Prototype Pollution,
  CVSS 7.4).
- **minimist 1.2.5:** CVE-2021-44906 (Prototype Pollution, CVSS 5.6).
- **Impacto:** alteración del comportamiento interno de la aplicación,
  caídas del servicio o puerta de entrada hacia otras áreas del servidor.
- **Corrección:** actualizar a las versiones estables más recientes y
  verificar que todas las funciones sigan operando sin errores.
  Responsable: Desarrollador de Software / Soporte TI.

## Prioridad 3 (media): encabezados de protección ausentes

- **Evidencia:** `reports/headers-2026-11-25.md` (portal respondiendo HTTP 200).
- **Faltantes:** Strict-Transport-Security, X-Content-Type-Options,
  X-Frame-Options, Content-Security-Policy, Referrer-Policy,
  Permissions-Policy.
- **Impacto:** la pantalla del portal puede ser suplantada (clickjacking) y
  una sesión activa interceptada mediante una página falsa.
- **Corrección:** activar las reglas de protección del navegador en la
  configuración del portal web. Responsable: Responsable de Seguridad e
  Infraestructura.

## Métricas

- Riesgos críticos y altos abiertos: 2 (1 crítico, 1 alto). Meta: 0 en
  producción al 16/12/2026.
- Aplicaciones de la clínica con revisión automática activa: 1 de 5 (20 %).
  Meta: 5 de 5 antes de cada actualización, al 30/04/2027.
