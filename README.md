# Carrión Motor · Web corporativa y catálogo

Aplicación web en Angular 20 para Carrión Motor, concesionario y taller de motos.

Incluye:

- **Inicio**: portada, servicios, motos destacadas y acceso a cita de taller.
- **Nosotros**: historia y forma de trabajar.
- **Catálogo y ficha de cada moto**: características, precio y descripción.
- **Contacto**: formulario validado, datos del negocio y plano de situación.
- **Páginas legales**: aviso legal, privacidad, cookies y condiciones de venta.

Es una aplicación solo de cliente: no hay backend ni base de datos.

## Tecnologías

- Angular 20 (componentes standalone, Router y Reactive Forms)
- TypeScript 5.9
- CSS propio, sin frameworks de interfaz
- Karma y Jasmine para los tests unitarios
- `angular-cli-ghpages` para publicar en GitHub Pages

## Puesta en marcha

Requisitos: Node.js `^20.19`, `^22.12` o `>=24`, con npm 8 o superior. Para los tests hace falta además Google Chrome.

```bash
git clone https://github.com/DavidBahillo/Motos.git
cd Motos
npm install
npm start
```

La web queda disponible en `http://localhost:4200`.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm start` | Servidor de desarrollo con recarga automática |
| `npm run build` | Build de producción en `dist/motos` |
| `npm run watch` | Build de desarrollo que se regenera con cada cambio |
| `npm test` | Tests unitarios en modo observación |
| `npm test -- --watch=false --browsers=ChromeHeadless` | Tests en una sola pasada, sin abrir ventana |

## Rutas

| Ruta | Página |
|---|---|
| `/` | Inicio |
| `/nosotros` | Nosotros |
| `/productos` | Catálogo |
| `/productos/:id` | Ficha de una moto |
| `/contacto` | Contacto |
| `/legal/aviso-legal` | Aviso legal |
| `/legal/privacidad` | Política de privacidad |
| `/legal/cookies` | Política de cookies |
| `/legal/condiciones` | Condiciones de venta |

Cualquier otra ruta redirige al inicio. Si el `:id` no existe en el catálogo, la ficha muestra un aviso con enlace al catálogo.

## Estructura

```text
public/
  favicon.svg
  brand/                 Símbolo de la marca en SVG
  img/                   Fotografías y CREDITS.md
src/
  index.html             Metadatos y carga de fuentes
  styles.css             Sistema de diseño global
  app/
    app.routes.ts        Rutas
    components/
      header/            Cabecera y menú móvil
      footer/            Pie de página
      logo/              Logotipo, en versión clara y oscura
      product-card/      Tarjeta de moto del catálogo
    pages/
      home/
      about/
      products/          Catálogo y products.data.ts
      product-detail/
      contact/
      legal/             aviso, condiciones, cookies y politicaprivacidad
```

## Añadir o editar motos

Todo el catálogo está en `src/app/pages/products/products.data.ts`. Para añadir una moto, incluye un objeto nuevo en `PRODUCTS`:

| Campo | Uso |
|---|---|
| `id` | Identificador único; forma la URL de la ficha |
| `name`, `category`, `price` | Nombre, tipo y precio, tal como se muestran |
| `description`, `longDescription` | Texto breve y texto ampliado de la ficha |
| `engine`, `power`, `weight`, `seatHeight` | Características técnicas |
| `image`, `alt` | Foto y su texto alternativo |
| `cutout`, `cutoutAlt` | Opcionales: moto recortada sin fondo; si falta, se usa `image` |
| `badge` | Opcional: etiqueta como «Novedad» u «Oferta» |
| `featured` | Opcional: con `true`, aparece también en el inicio |

Guarda las imágenes en `public/img` y escribe su ruta sin barra inicial (`img/mi-moto.webp`), para que funcionen también en GitHub Pages. Anota su origen en [`public/img/CREDITS.md`](public/img/CREDITS.md).

## Diseño

Los colores, tipografías, tamaños y espaciados están definidos como variables CSS al principio de `src/styles.css`. El tema es oscuro, con amarillo de señal como color de acento y sin esquinas redondeadas. Toda la web usa Bricolage Grotesque (los títulos combinan pesos con la clase `t-light` para la parte fina) y el logotipo, Barlow Condensed, ambas cargadas desde Google Fonts.

## Formulario de contacto

Valida los campos en el navegador y abre el cliente de correo del visitante con el mensaje ya redactado (`mailto:`). La web no envía ni guarda el mensaje: el visitante tiene que enviarlo desde su correo.

La dirección de destino está en `src/app/pages/contact/contact.ts`. Si cambia, actualízala también en `contact.html`, el aviso legal y la política de privacidad.

## Publicación en GitHub Pages

```bash
npx ng deploy --base-href=/Motos/
```

Genera el build de producción y lo sube a la rama `gh-pages` del repositorio. El valor de `--base-href` debe coincidir con el nombre del repositorio. Con `--dry-run` se puede probar sin publicar nada.

En cualquier otro alojamiento, configura el servidor para que devuelva `index.html` en las rutas que no correspondan a un archivo.

## Créditos

Las fotografías proceden de Unsplash y Pexels, salvo `nosotros-mecanico.webp`, cuya licencia está sin confirmar. El detalle está en [`public/img/CREDITS.md`](public/img/CREDITS.md).
