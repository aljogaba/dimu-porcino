# Validación técnica — DIMUPorcino
Versión de referencia: v0.5.2-dev · 2026-12-03.

## Pruebas existentes
`npm test` desde la raíz ejecuta tests/calculators.test.js mediante Node. El archivo revisado contiene estos siete controles de referencia; son valores esperados del archivo, no resultados de nueva ejecución.

| Caso | Parámetros | Esperado |
|---|---|---|
| Proporción finita | N=256, p=46.5%, d=5%, C=.95 | 154 |
| Proporción finita | N=3500, p=50%, d=5%, C=.95 | 347 |
| Detección finita | N=4526, prevalencia 5%, Se=90%, C=.95 | 65 |
| Detección finita | N=4526, prevalencia 10%, Se=90%, C=.95 | 32 |
| Variante (núcleo, no meta recomendada) | frecuencia 5%, C=.95 | 59 |
| Rendimiento | 844, 46.5%, 90%, 70%, 95% | 234.88731 secuencias esperadas |
| Embudo | meta 59, 40%, 90%, 70%, 100%, C=.95 | 279 muestras según prueba |

## Pendientes de comprobación
Ejecutar batería y registrar entorno/commit/resultado; verificar contra cálculo independiente, unidades y escala de porcentaje, pérdidas y límites de N, sensibilidad/especificidad y umbral, asignaciones proporcionales, inventarios por etapa/sitio, conclusión conjunta/independiente, embudo de positivas y muestras totales sin doble sensibilidad, escenarios inviables, mensajes, accesibilidad, privacidad y reporte. No tratar valores esperados como pruebas aprobadas. No cambiar fórmulas por diferencias de documentación sin revisión metodológica. La versión -dev no es estable.

## Evidencia
Registrar por caso fecha, commit, entrada, esperado, obtenido, tolerancia y resultado. Utilizar datos sintéticos o autorizados, nunca datos privados en GitHub.
