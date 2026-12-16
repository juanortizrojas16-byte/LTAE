# Laboratorio de Tecnologías Avanzadas en Educación — versión 2

## Revisar localmente

Descomprime todo el ZIP. Abre el archivo index.html en Chrome, Edge o Firefox. Conserva todas las carpetas y archivos junto al HTML: los PDF y las fotografías se cargan mediante rutas relativas.

## Actualizar el sitio existente en GitHub Pages

1. Ingresa a https://github.com/juanortizrojas16-byte/LTAE.
2. Selecciona **Add file > Upload files**. Arrastra el contenido descomprimido (archivos y carpetas), no el ZIP ni la carpeta contenedora. index.html debe quedar en la raíz del repositorio.
3. Selecciona **Commit changes**. Las versiones nuevas de los archivos con el mismo nombre reemplazarán las anteriores. No es necesario borrar el repositorio.
4. Mantén GitHub Pages en **Settings > Pages**, rama main y raíz /(root). No ingreses nada en Custom domain. La publicación se ejecuta automáticamente.
5. Revisa **Actions > pages build and deployment** y, cuando termine, abre https://juanortizrojas16-byte.github.io/LTAE/. Si ves la versión anterior, usa Ctrl + F5.

## Contenido

- index.html: textos institucionales y cuatro categorías de métricas.
- styles.css / app.js: diseño y navegación.
- contenido.js: los cinco manuales y las siete experiencias, con categoría, descripción y ruta.
- assets/: escudo oficial aportado, logo del laboratorio, fotografías de recursos y una imagen de referencia del Ultracortex.
- manuales/: copias de los PDF entregados, sin alterar su contenido.
- experiencias/: las siete fotografías entregadas, sin editar sus contenidos.

Para añadir nuevos manuales o experiencias, carga el archivo en la carpeta que corresponda y agrega una entrada al arreglo correspondiente de contenido.js. Usa nombres de archivo sin tildes ni espacios y rutas relativas. Actualiza tarjetas, barras y detalles de métricas de forma consistente.

## Revisión antes de publicar

- La imagen del casco Ultracortex es una fotografía de referencia del fabricante OpenBCI, no una fotografía del equipo físico del laboratorio. Fuente: https://shop.openbci.com/products/ultracortex-mark-iv ; imagen: https://cdn.shopify.com/s/files/1/0613/9353/products/DSC02861.jpg . Confirma autorización para reutilización pública o reemplázala por una foto del equipo del laboratorio.
- Las categorías y los textos de las experiencias se asignaron según el contenido visible de las fotografías; no se atribuyen eventos a una institución o fecha no confirmadas.
- Varias fotos muestran menores de edad: verifica que exista autorización expresa para divulgación pública en internet de su imagen, además de las autorizaciones de las demás personas. No publiques las fotos si no se cuenta con dichos permisos; retíralas tanto de experiencias/ como del arreglo experiencias en contenido.js antes de subirlas.
- Los totales de las cuatro categorías de métricas son 117, 154, 111 y 26. Las cifras no son necesariamente personas únicas. Los nombres incompletos de dos filas de investigación de la electiva Robótica y Educación se muestran como registro 1 y registro 2, sin asumir el periodo.
- Historia, misión y visión son propuestas para aprobación institucional. Conserva la configuración del sitio ya publicada.
