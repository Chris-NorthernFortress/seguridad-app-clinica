# Seguridad de la Aplicación Clínica — Revisión Automatizada

Flujo automatizado de verificación de seguridad, configuración de las
revisiones e historial de hallazgos de la aplicación clínica.

- **Autor:** Christian Michel Avila Garibay (Equipo de Desarrollo y Seguridad,
  4.º semestre, Licenciatura en Ciberseguridad, CUGDL)
- **Revisión académica:** Mtro. Alejandro Padilla
- **Informe ejecutivo:** `docs/Informe_Ejecutivo_Seguridad_App_Clinica.pdf`
  (26 de noviembre de 2026)

## Qué hay en este repositorio

| Ruta | Contenido |
|---|---|
| `app/` | Aplicación de práctica de la clínica (portal web y búsqueda de pacientes) |
| `.github/workflows/security-scan.yml` | Flujo automatizado: npm audit, Trivy, revisión SQL y de encabezados |
| `scripts/` | Revisiones propias: `check-sqli.js` y `check-headers.js` |
| `reports/` | Historial de hallazgos de la revisión del 25/11/2026 |
| `docs/` | Informe ejecutivo entregado a la Dirección General |

La revisión automatizada se ejecutó el **25 de noviembre de 2026**; este
repositorio consolida el flujo, la configuración y el historial de hallazgos
el **3 de diciembre de 2026**.

## La aplicación de práctica

`app/` es una réplica de práctica del portal de la clínica, con datos
ficticios y la capa de datos simulada. Contiene **a propósito** las tres
debilidades del informe, para que el flujo las detecte:

1. **Inyección SQL (crítica):** `app/db.js` construye la consulta
   concatenando la entrada del usuario (CWE-89).
2. **Componentes desactualizados (alta):** `lodash 4.17.15` y
   `minimist 1.2.5`, con fallas públicas conocidas.
3. **Sin protección de sesión y pantalla (media):** el portal no envía
   encabezados de seguridad del navegador.

No desplegar en producción. No contiene datos reales de pacientes.

## El flujo automatizado

`.github/workflows/security-scan.yml` corre en cada push, en cada pull
request y cada lunes a las 08:00 UTC, antes de publicar cambios:

| Trabajo | Qué revisa | Informe |
|---|---|---|
| `dependencias` | `npm audit` sobre `app/` | Prioridad 2 |
| `trivy` | Escaneo Trivy del repositorio (v0.76.2 fijada) | General |
| `consultas-sql` | `scripts/check-sqli.js` (CWE-89) | Prioridad 1 |
| `encabezados` | `scripts/check-headers.js` contra el portal | Prioridad 3 |

Los reportes quedan como artefactos de cada corrida y el historial
consolidado vive en `reports/`.

## Hallazgos de la revisión del 25/11/2026

Detalle completo en `reports/hallazgos-2026-11-25.md`.

| Prioridad | Riesgo | Estado | Fecha límite |
|---|---|---|---|
| 1 (crítica) | Acceso no autorizado a la base de datos | Abierto | 02/12/2026 |
| 2 (alta) | lodash y minimist desactualizados | Abierto | 09/12/2026 |
| 3 (media) | Protección insuficiente de sesión y pantalla | Abierto | 16/12/2026 |

Costo estimado de corrección: **$14,000 MXN** (28 horas del equipo técnico
interno, sin licencias nuevas).

## Cómo correr las revisiones en local

```bash
cd app
npm install
npm start          # portal en http://localhost:3000

# Desde la raíz del repo:
node scripts/check-sqli.js        # Prioridad 1
node scripts/check-headers.js     # Prioridad 3 (levanta el portal solo)
npm audit --prefix app            # Prioridad 2
```

## Plan de adopción

- **Fase 1 (dic 2026 – ene 2027):** revisión automática permanente en la
  app actual y capacitación del personal técnico.
- **Fase 2 (feb – mar 2027):** Expediente Clínico Electrónico y Portal de
  Citas y Pacientes; no publicar con riesgos críticos.
- **Fase 3 (abr 2027 en adelante):** Facturación y Farmacia Interna, con
  reporte ejecutivo mensual.

Meta: 0 hallazgos críticos o altos en producción al 16/12/2026 y 5 de 5
aplicaciones con revisión automática antes de cada actualización al
30/04/2027.
