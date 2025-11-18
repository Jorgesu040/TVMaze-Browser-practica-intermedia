# TVMaze Browser

Aplicación web de búsqueda y gestión de series de TV utilizando la [API de TVMaze](https://www.tvmaze.com/api). Proyecto desarrollado como práctica intermedia del curso de Desarrollo Web Cliente 2025/26.

## Características

- **Búsqueda inteligente**: Búsqueda fuzzy con múltiples criterios (nombre, género, resumen) usando Fuse.js
- **Gestión de favoritos**: Añade y elimina series favoritas con persistencia en localStorage
- **Vista de detalle**: Modal con información completa de cada serie
- **Filtros y ordenación**: Ordena por fecha de estreno o calificación
- **Diseño responsive**: Adaptado a móviles, tablets y escritorio
- **Animaciones**: Transiciones CSS + Framer Motion para entrada/salida de items

## Tecnologías

- **React** - Framework principal
- **Vite** - Build tool y dev server
- **Fuse.js** - Motor de búsqueda fuzzy
- **Framer Motion** - Animaciones
- **Headless UI** - Componentes accesibles (modales)
- **Lucide React** - Iconos
- **@smastrom/react-rating** - Componente de rating
- **@formkit/auto-animate** - Animaciones automáticas

## Librerías y su uso

### Búsqueda y filtrado

- **Fuse.js** (`useSearch.js`): Implementa búsqueda fuzzy tolerante a errores tipográficos. Se crean 4 instancias de Fuse con diferentes configuraciones para buscar por nombre, género, resumen o todo combinado.

### UI y componentes

- **Headless UI** (`itemTV.jsx`): Proporciona componentes `Dialog`, `DialogPanel` y `DialogBackdrop` para el modal de detalle de series. Incluye gestión automática de focus trap y accesibilidad.
- **Lucide React** (`addFavourite.jsx`, `searchBar.jsx`, `navbar.jsx`): Iconos SVG (`HeartPlus`, `HeartMinus`, `Search`, `Heart`) como componentes React.
- **@smastrom/react-rating** (`itemTV.jsx`): Componente `Rating` para mostrar calificaciones visuales con estrellas personalizadas (`StickerStar`).

### Animaciones

- **Framer Motion** (`searchedItems.jsx`): `AnimatePresence` y `motion.div` para animar entrada/salida de items en la lista de resultados con transiciones de opacidad, escala y posición.
- **@formkit/auto-animate** (`addFavourite.jsx`): Hook `useAutoAnimate` para animar automáticamente el cambio de icono en el botón de favoritos sin configuración manual.
- **Animaciones manuales** (`itemTV.jsx`): Animaciones para la aparición y cierre del modal

## Estructura del proyecto

```
src/
├── components/          # Componentes de UI
│   ├── addFavourite.jsx    # Botón de favoritos
│   ├── itemTV.jsx          # Card de serie + modal de detalle
│   ├── logo.jsx            # Logo de la app
│   ├── navbar.jsx          # Barra de navegación
│   ├── searchBar.jsx       # Barra de búsqueda con filtros
│   └── searchedItems.jsx   # Cuadrícula de resultados
├── hooks/               
│   ├── useTVMazeData.js    # Fetch y caché de datos de la API
│   ├── useFavorites.js     # Gestión de favoritos
│   └── useSearch.js        # Lógica de búsqueda y filtrado
├── styles/              # CSS por componente
│   ├── addFavourite.css
│   ├── itemTV.css
│   ├── navbar.css
│   ├── searchBar.css
│   └── searchedItems.css
├── utils/               # Utilidades
│   └── sortUtils.js        # Funciones de ordenación
├── App.jsx              
├── App.css              
├── index.css            
└── main.jsx             
```

## Galería de imágenes

### Vista principal - Búsqueda y resultados (Desktop)
![Búsqueda de series](./screenshots/grid-black-desktop.png)
Interfaz de búsqueda con filtros de ordenación y búsqueda. Muestra resultados en formato grid con información básica de cada serie, botones de favoritos y calificación. Aplicando el filtro de ordenar por valoración

### Vista grid - Mobile y Tablet
![Grid mobile y tablet](./screenshots/grid-black-mobile-tablet.png)
Adaptación responsiva del grid de resultados para dispositivos móviles y tablets, con layout de la barra de búsqueda adaptado, y el boton de favoritos activo.

### Modal de detalle - Desktop (Tema oscuro)
![Modal detalle desktop oscuro](./screenshots/modal-black-desktop.png)
Vista detallada de una serie con información completa: tipo, duración, estado, horario de transmisión, enlaces externos (sitio oficial, IMDB) y sinopsis completa. Incluye imagen en grande y calificación con estrellas.

### Modal de detalle - Mobile (Tema oscuro)
![Modal detalle mobile oscuro](./screenshots/modal-black-mobile.png)
Modal deslizante desde la base en dispositivos móviles (<600px) con layout adaptado verticalmente. Imagen a pantalla completa y todos los detalles accesibles.

### Modal de detalle - Desktop (Tema claro)
![Modal detalle desktop claro](./screenshots/modal-white-desktop.png)
Mismo contenido del modal pero con tema claro, en el que se ve la compatibilidad con `prefers-color-scheme: light` para usuarios que prefieren temas claros.



## Funcionalidades principales

### Búsqueda

- Campo de búsqueda con mínimo 3 caracteres
- Búsqueda fuzzy en 3 modos:
  - **Todo**: Busca en nombre, género y resumen (ponderado)
  - **Nombre**: Solo en el título de la serie
  - **Género**: Solo en géneros
  - **Resumen**: Solo en la descripción

### Favoritos

- Botón de añadir/quitar favoritos en cada serie
- Persistencia en localStorage
- Marcar vista de solo favoritos desde la navbar
- Sincronización automática del estado visual

### Ordenación

- Sin ordenar (orden devuelto por la API)
- Fecha de estreno (ascendente/descendente)
- Calificación (mayor a menor)

### Detalle de serie

- Modal con información completa:
  - Imagen en alta resolución
  - Información general (tipo, duración, estado, estreno)
  - Horario y cadena de transmisión
  - Enlaces externos (sitio oficial, IMDB)
  - Sinopsis completa
  - Calificación visual con estrellas
  - etc.

## Responsive design

- **Desktop** (>990px): Layout completo con barra de búsqueda horizontal
- **Tablet** (590-990px): Barra de búsqueda adaptada con filtros apilados, navbar reorganizada
- **Mobile** (<590px): Modal deslizante desde abajo, navbar apilada verticalmente
- **Modal mobile** (<600px): Transición de slide-up en lugar de pop-up

### Media queries implementadas

- `@media (max-width: 990px)` - searchBar.css (wrap de filtros)
- `@media (max-width: 600px)` - itemTV.css (modal pantalla completa)
- `@media (max-width: 590px)` - navbar.css (diseño vertical)
- `@media (prefers-color-scheme: dark)` - index.css (tema oscuro automático)

## Caché y optimización

- **Caché de datos**: Las series se guardan en localStorage tras el primer fetch
- **Búsqueda local**: Todas las búsquedas se realizan sobre datos cacheados
- **Animaciones CSS**: Transiciones con `transform` y `opacity`
- **Animaciones React**: Framer Motion para entrada/salida de items en lista
- **Auto-animate**: @formkit/auto-animate en botón de favoritos
- **Layout con flexbox**: Flexbox con `gap` y `clamp()` para espaciado fluido

## Licencia

Proyecto educativo - Desarrollo Web Cliente 2025/26
