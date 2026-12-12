# UI Kit Huellitas: rescate y adopción animal

Librería de componentes en CSS3 puro, sin frameworks.

**Autor:** Juan Daniel Santos Ponce
**Materia:** Desarrollo de Sistemas Informáticos, Actividad 5 (Unidad 3)

## Archivos
- `index.html`: página de demostración de los componentes.
- `style.css`: estilos organizados por secciones.

## Guía de uso
Enlazar la hoja de estilos en el `<head>`:

    <link rel="stylesheet" href="style.css">

| Componente | Clases | Uso |
|---|---|---|
| Botón | `btn` + `btn-primario`, `btn-secundario`, `btn-peligro` o `btn-borde` | `<button class="btn btn-primario">Adoptar</button>` |
| Tarjeta | `tarjeta`, `tarjeta-foto`, `tarjeta-cuerpo` | Ficha de un animal; van dentro de `rejilla` |
| Etiqueta | `etiqueta` + `etiqueta-error` (alta), `etiqueta-advertencia` (media), `etiqueta-exito` (baja) | `<span class="etiqueta etiqueta-error">Urgencia alta</span>` |
| Alerta | `alerta` + `alerta-exito`, `alerta-advertencia` o `alerta-error` | Mensajes al usuario |
| Formulario | `formulario`, `campo`, `campo-completo` | Cada `label` con su `input` o `select` dentro de `campo` |
| Tabla | `tabla-contenedor`, `tabla` | Listado de rescates |
| Estructura | `cabecera`, `barra`, `menu`, `contenedor`, `seccion`, `pie` | Distribución de la página |

## Colores
Se cambian en `:root`: `--color-primario`, `--color-secundario`, `--color-exito`, `--color-error` y `--color-advertencia`.

## Accesibilidad y adaptabilidad
Formularios con `label`, foco visible y estados escritos con texto (no solo color).
En pantallas de hasta 700px el contenido se reorganiza con media queries.

## Técnicas usadas
Variables CSS, `box-sizing: border-box`, Flexbox, Grid, posicionamiento, gradientes, pseudoclases y media queries.

## Cómo verlo
Abrir `index.html` en el navegador.

## Ramas
El trabajo se hizo en `feature/ui-kit` y se fusionó en `develop`.
