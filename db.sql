CREATE DATABASE flower_shop;
USE flower_shop;
CREATE TABLE usuarios(
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
SHOW TABLES;
CREATE TABLE categorias(
    id_categoria INT AUTO_INCREMENT PRIMARY KEY,
    nombre_categoria VARCHAR(100) NOT NULL
);
CREATE TABLE productos(
    id_producto INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10,2),
    stock INT,
    id_categoria INT,
    FOREIGN KEY(id_categoria)
    REFERENCES categorias(id_categoria)
);
CREATE TABLE pedidos(
    id_pedido INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total DECIMAL(10,2),
    estado VARCHAR(50),

    FOREIGN KEY(id_usuario)
    REFERENCES usuarios(id_usuario)
);
CREATE TABLE detalle_pedido(
    id_detalle INT AUTO_INCREMENT PRIMARY KEY,
    id_pedido INT,
    id_producto INT,
    cantidad INT,
    subtotal DECIMAL(10,2),

    FOREIGN KEY(id_pedido)
    REFERENCES pedidos(id_pedido),

    FOREIGN KEY(id_producto)
    REFERENCES productos(id_producto)
);
INSERT INTO categorias(nombre_categoria)
VALUES
('Rosas'),
('Orquídeas'),
('Girasoles');

INSERT INTO productos
(nombre,descripcion,precio,stock,id_categoria)
VALUES
('Rosas Rojas','Ramo de 12 rosas',500,20,1),
('Orquídea Blanca','Orquídea premium',750,10,2),
('Girasoles','Ramo de girasoles',350,15,3);

INSERT INTO usuarios
(nombre,email,password)
VALUES
('Ignacio Rivera',
'ignacio@gmail.com',
'1234');

SELECT * FROM productos;
SELECT * FROM usuarios;
SELECT * FROM categorias;
SELECT COUNT(*) AS total_usuarios
FROM usuarios;
SELECT * FROM usuarios ORDER BY id DESC;
DESC usuarios;
SELECT * FROM usuarios ORDER BY id_usuario DESC;