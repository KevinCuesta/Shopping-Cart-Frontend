# Frontend - Shopping Cart

## Descripción general

Este proyecto es el frontend del carrito de compras, construido con React. Su objetivo es ofrecer una interfaz clara y moderna para navegar productos, armar el carrito y completar pedidos con conexión directa al backend.

## Qué incluye

- Visualización de productos desde la API del backend
- Agregar, eliminar y actualizar cantidades en el carrito
- Resumen de compra con subtotal y totales
- Proceso de checkout con envío de orden al backend
- Estilo responsive para diferentes tamaños de pantalla

## Estructura principal

### `src/App.jsx`
Es el componente principal.
- carga productos del backend
- administra el estado del carrito
- maneja mensajes de éxito y error
- controla el proceso de checkout

### `src/components/ProductList.jsx`
Muestra los productos en tarjetas.
- nombre, descripción, precio y stock
- botón para agregar al carrito
- diseño limpio y responsive

### `src/components/ShoppingCart.jsx`
Presenta el contenido del carrito.
- lista de productos seleccionados
- botones para sumar o restar unidades
- opción para eliminar artículos
- resumen de totales
- checkout final

## Colores y estilo

El frontend usa un diseño con degradados suaves y secciones bien diferenciadas. El estilo mantiene la misma esencia visual, con un enfoque en la lectura clara y la interacción cómoda.

## Cómo ejecutar

1. Abre una terminal en la carpeta del proyecto:
2. Instala dependencias si no lo has hecho:
   `npm install`
3. Inicia la aplicación:
   `npm start`


## Repositorios relacionados

- Base de datos: https://github.com/KevinCuesta/Shopping-Cart-Bd/tree/dev
- Frontend: https://github.com/KevinCuesta/Shopping-Cart-Frontend/tree/dev
- Backend: https://github.com/KevinCuesta/Shopping-Cart-Backend/tree/dev
