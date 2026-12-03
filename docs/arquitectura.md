# Arquitectura técnica — DIMUPorcino
**Versión:** v0.5.2-dev · 2026-12-03.

## Componentes
`index.html` y `assets/css/` presentan interfaz estática; `js/app.js` gestiona selección de módulo, formularios, inventario real/estimado, validación, cálculos y presentación; `js/modules/calculators.js` expone SampleCalculators (proporción, detección finita, especificidad de grupo, cálculo binomial, embudo y asignación proporcional); `js/modules/inventory.js` implementa flujo productivo simplificado. `js/tool-shell.js` sostiene identidad visual. `package.json` y `tests/calculators.test.js` permiten ejecutar pruebas del núcleo mediante Node; no son dependencias de producción. GitHub Pages entrega archivos estáticos.

## Flujo y métodos
Entrada elegible → selección de objetivo/unidades → núcleo estadístico o flujo productivo → resultados, fórmulas y advertencias. Separar cálculo territorial, granja y secuenciación. `prevalenceSample` usa aproximación normal, corrección finita y pérdidas; detección finita usa modelo hipergeométrico con sensibilidad; `herdSpecificity` usa independencia de falsos positivos y umbral; cálculo molecular usa producto de probabilidades condicionales y binomial para meta. El motor mantiene variantDetection, y la interfaz ofrece detección y estimación de frecuencia de linajes/variantes en el desplegable «Opciones inferenciales experimentales», con advertencias de representatividad e independencia. Asignación proporcional redondea según población. Ver [fórmulas](formulas.md). Las probabilidades internas se acotan numéricamente; extremos, tamaños inviables, pérdidas, umbrales y precisión requieren pruebas específicas. No extrapolar a cualquier diseño complejo.

## Origen y reutilización
El autor declara implementación propia de métodos generales; el inventario estimado deriva de sus aportaciones propias al flujo SIPRO-Porcino, sin dependencia de ejecución entre aplicaciones. Conservar origen, versión, derechos, adaptación y pruebas al reutilizar. No distribuir hojas privadas ni atribuir exclusividad sobre métodos estadísticos.

## Privacidad y límites
Revisión estática de fuentes de interfaz y módulos; cálculo local según estructura, sin prueba dinámica de navegador o red. Verificar persistencia/transmisión, recursos externos, escape de texto y reporte antes de congelar. No cargar datos de terceros sin permiso. Conservar evidencia y copias privadas fuera del repositorio público; no guardar secretos. Ver [manual](manual-usuario.md), [validación](validation.md) y [expediente](trazabilidad-registro.md).
