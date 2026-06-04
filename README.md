# TiendaVue — Frontend

Aplicación Vue.js para gestión de productos con autenticación, carrito de compras y subida de imágenes.

## Tecnologías
- Vue 3 + Composition API
- Vue Router 4
- Pinia (estado global)
- Axios (peticiones HTTP)

## Instalación

```bash
npm install
npm run dev
```

## Variables de entorno
La API debe estar corriendo en `http://localhost:8000`

## Vistas disponibles
- `/` — Home con últimos productos
- `/catalogo` — Catálogo con búsqueda en tiempo real
- `/catalogo/:id` — Detalle de producto
- `/carrito` — Carrito de compras
- `/login` — Inicio de sesión
- `/register` — Registro de usuario
- `/admin` — Panel de administración (requiere autenticación)
- `/admin/productos` — Gestión de productos con imágenes

## Funcionalidades
- CRUD completo de productos
- Autenticación con tokens Sanctum
- Carrito persistente en localStorage
- Subida de imágenes de productos
- Rutas protegidas con guards
- Búsqueda en tiempo real