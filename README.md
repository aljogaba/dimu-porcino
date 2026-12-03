# DIMUPorcino

**Diseño Integral de Muestreo Porcino**

DIMUPorcino es una herramienta web para diseñar muestreos sanitarios en tres niveles:

1. Estado, región o municipio: granjas y cerdos por granja.
2. Una granja: etapa, sitio, caseta o lote y cerdos.
3. Secuenciación: secuencias utilizables, rendimiento laboratorial y población de origen.

Forma parte del **Laboratorio de Sistemas Porcícolas**.

## Autoría

Desarrollado por **Alberto Jorge Galindo-Barboza**.

Perfil profesional: https://aljogaba.github.io/

## Versión y estado

Versión actual: `v0.5.2-dev`

Estado: **en desarrollo y validación**. La versión `-dev` no debe interpretarse como una liberación estable.

## Aplicación

https://aljogaba.github.io/dimu-porcino/

## Uso local

Abra `index.html` con Live Server o directamente en un navegador moderno.

## Pruebas

```bash
npm test
```

## Inventario estimado

El módulo usa una implementación propia simplificada, basada en metodologías generales de flujo productivo y en las aportaciones propias del autor al desarrollo de SIPRO-Porcino: hembras reproductoras, partos/hembra/año, nacidos vivos, lactancia, duración de etapas, mortalidad y reemplazos. Su salida es un inventario promedio simultáneo, no el inventario real de una fecha específica.

## Cita sugerida

Galindo-Barboza, A. J. (2026). *DIMUPorcino: Diseño Integral de Muestreo Porcino* (v0.5.2-dev). Laboratorio de Sistemas Porcícolas.

Consulte también `CITATION.cff`.

## Derechos

© 2026 Alberto Jorge Galindo-Barboza. Todos los derechos reservados.

La aplicación pública es de uso gratuito, con reconocimiento de la herramienta y su autor cuando se utilicen sus resultados en publicaciones, informes y materiales técnicos. El código fuente y las aportaciones originales permanecen propietarios; no se concede una licencia de código abierto. Los métodos epidemiológicos y estadísticos generales, los datos de usuarios y los componentes de terceros conservan su régimen propio. Consultar [LICENSE](LICENSE) y [CITATION.cff](CITATION.cff).

## Protección y citación científica

Ruta documental prevista: registro del programa de cómputo ante INDAUTOR, publicación de una versión identificable y obtención de DOI de software, con metadatos de autoría y cita actualizados. No se ha solicitado registro ni asignado DOI. Revisar condiciones del depósito y derechos de terceros antes de archivar una versión; no publicar hojas de cálculo privadas ni datos de usuarios. El DOI no sustituye al registro de derechos de autor.

## Documentación y expediente
- [Manual de usuario](docs/manual-usuario.md)
- [Arquitectura técnica](docs/arquitectura.md)
- [Fórmulas](docs/formulas.md)
- [Validación](docs/validation.md)
- [Trazabilidad y preparación para registro](docs/trazabilidad-registro.md)
