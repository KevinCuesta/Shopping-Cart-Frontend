-- Script para poblar la base de datos con datos de ejemplo
-- Ejecutar en la base de datos PostgreSQL

-- Insertar categorías
INSERT INTO inventory.category (id, name, description) VALUES
(1, 'Electrónicos', 'Dispositivos electrónicos y gadgets'),
(2, 'Ropa', 'Prendas de vestir y accesorios'),
(3, 'Hogar', 'Artículos para el hogar'),
(4, 'Deportes', 'Equipamiento deportivo');

-- Insertar productos
INSERT INTO inventory.product (id, name, description, price, stock, category_id) VALUES
(1, 'Smartphone XYZ', 'Teléfono inteligente de última generación', 599.99, 50, 1),
(2, 'Laptop ABC', 'Computadora portátil para trabajo y gaming', 1299.99, 25, 1),
(3, 'Camiseta Casual', 'Camiseta de algodón cómoda', 19.99, 100, 2),
(4, 'Zapatillas Running', 'Zapatillas para correr cómodas', 89.99, 75, 4),
(5, 'Cafetera Eléctrica', 'Cafetera automática para hogar', 149.99, 30, 3),
(6, 'Auriculares Bluetooth', 'Auriculares inalámbricos con cancelación de ruido', 199.99, 40, 1),
(7, 'Pantalones Jeans', 'Pantalones vaqueros clásicos', 49.99, 60, 2),
(8, 'Balón de Fútbol', 'Balón oficial para partidos', 29.99, 80, 4);