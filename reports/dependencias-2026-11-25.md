# Componentes desactualizados — 25 de noviembre de 2026

Revisión de dependencias de `app/` (versiones fijadas en `app/package-lock.json`).
Corresponde al hallazgo de Prioridad 2 (alta) del informe ejecutivo del 26/11/2026.

| Componente | Versión instalada | Estado |
|---|---|---|
| lodash | 4.17.15 | Desactualizada, con fallas públicas |
| minimist | 1.2.5 | Desactualizada, con fallas públicas |

## lodash 4.17.15

- **CVE-2020-8203** — Prototype Pollution en lodash (versiones anteriores a 4.17.21), CVSS 7.4 (alta).
- **CVE-2020-7608** — Prototype Pollution vía `_.zipObjectDeep` (versiones anteriores a 4.17.19), CVSS 7.4 (alta).
- Un atacante puede alterar el comportamiento interno de la aplicación y, en
  combinación con otros fallos, provocar caídas del servicio o abrir una
  puerta hacia otras áreas del servidor.

## minimist 1.2.5

- **CVE-2021-44906** — Prototype Pollution en minimist (versiones anteriores
  a 1.2.6), CVSS 5.6 (media).
- La herramienta se usa para leer los argumentos de arranque del portal
  (`--port`); la falla permite contaminar el prototipo de los objetos
  procesados.

## Corrección prevista (fecha límite 09/12/2026)

Actualizar ambas herramientas a sus versiones estables más recientes
(lodash ≥ 4.17.21, minimist ≥ 1.2.6) y verificar que todas las funciones de
la clínica sigan operando sin errores. Responsable: Desarrollador de
Software / Soporte TI.

## Nota sobre la verificación

La verificación con `npm audit` corre en el flujo automatizado
(`.github/workflows/security-scan.yml`) en cada push y cada lunes. En el
entorno local de preparación no se pudo ejecutar `npm audit` porque el
registro de paquetes bloquea el endpoint de auditoría; las versiones y los
CVE de esta ficha se verificaron contra `package-lock.json` y la base
pública de vulnerabilidades (NVD / GitHub Advisory).
