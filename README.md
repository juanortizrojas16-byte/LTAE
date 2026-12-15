# Laboratorio de Tecnologías Avanzadas en Educación

Boceto estático de sitio web para revisión institucional. No requiere instalaciones, servidor de aplicaciones ni base de datos.

## Vista local
Extrae el ZIP completo y abre `index.html` en Chrome, Edge o Firefox. Conserva todas las carpetas junto al HTML.

## Publicar en GitHub Pages
1. En https://github.com/new crea un repositorio público, por ejemplo `laboratorio-tecnologias-avanzadas`. Usa una cuenta autorizada por la Universidad si va a ser un sitio institucional.
2. En el repositorio, usa **Add file > Upload files** (o el enlace de carga de un repositorio vacío). Arrastra los archivos y carpetas extraídos, no el ZIP ni la carpeta contenedora. `index.html` debe quedar en la raíz del repositorio. Confirma con **Commit changes**.
3. En **Settings > Pages > Build and deployment > Source**, selecciona **Deploy from a branch**, rama `main`, carpeta `/(root)` y guarda.
4. En la misma sección GitHub mostrará el enlace al finalizar el despliegue. Para un repositorio de proyecto será `https://TU-USUARIO.github.io/laboratorio-tecnologias-avanzadas/` (ejemplo, no dirección activa).
5. Las futuras modificaciones se publicarán al confirmar los cambios en la rama seleccionada.

Documentación: https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Actualizar contenidos
- `assets/escudo.svg`: marcador provisional. Sustituir por el escudo oficial autorizado. Si es PNG, guardar `assets/escudo.png` y cambiar `src` y `alt` en `index.html`.
- `manuales/`: guardar PDF autorizados. En `contenido.js`, añadir un objeto en `manuales` por archivo, siguiendo el ejemplo comentado. Las rutas son relativas a la raíz. El sitio ofrece un enlace al PDF.
- `experiencias/`: guardar fotos autorizadas. En `contenido.js`, añadir un objeto en `experiencias` por registro siguiendo el ejemplo. Incluir texto alternativo.
- `index.html`: editar historia, misión, visión, servicios, métricas y datos de contacto. Si cambian las métricas, actualizar tarjetas, barras y detalles de forma consistente.
- `styles.css`: diseño visual y adaptación a móviles.
- `app.js`: navegación, pestañas, filtro de métricas y carga de contenidos.

## Notas de revisión
Historia, misión y visión son propuestas editoriales, no declaraciones oficiales aprobadas. Las métricas se calcularon a partir de los datos facilitados y no representan personas únicas. No se informó un periodo global, cantidades para dos visitas ni número de sesiones de cursos. Los préstamos se describen sujetos a coordinación y disponibilidad. No hay formulario de recepción ni sistema de reservas: los enlaces de contacto abren el cliente de correo del visitante.

GitHub Pages es público: antes de publicar, revisar permisos de uso de escudo, fotografías, manuales, datos personales y nombres; no subir registros internos ni información confidencial. Mantener el sitio con una cuenta institucional autorizada.
