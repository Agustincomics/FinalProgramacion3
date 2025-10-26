import poolMigration from '../config/connectionMigration.js';
import pool from '../config/db.js';

export const createDatabase = async (req, res) => {
  try{
    const dbName = process.env.MYSQL_DATABASE;
    await poolMigration.query(`DROP DATABASE IF EXISTS ${dbName}`)
    await poolMigration.query(`CREATE DATABASE ${dbName}`)
    res.json({status: 200, payload: 'Database creada'})
  }
  catch(error){
    console.log(error)
  }
}

export const createTables = async (req, res) => {
  try {
    const dbName = process.env.MYSQL_DATABASE;
    await poolMigration.query(`USE ${dbName};`);
    await poolMigration.query(`
      -- TABLA USUARIOS
      CREATE TABLE IF NOT EXISTS usuarios (
        id_usuario INT NOT NULL AUTO_INCREMENT,
        username VARCHAR(50) NOT NULL,
        password VARCHAR(20) NOT NULL,
        rol ENUM('admin','user') NOT NULL DEFAULT 'user',
        estado_usuario ENUM('A','I') NOT NULL,
        email VARCHAR(100),
        UNIQUE (username),
        UNIQUE (email)
      );

      CREATE TABLE IF NOT EXISTS categorias(
        id_categoria INT AUTO_INCREMENT PRIMARY KEY,
        nombre VARCHAR(100) NOT NULL
      );

      CREATE TABLE IF NOT EXISTS productos(
        id_producto INT PRIMARY KEY AUTO_INCREMENT,
        nombre VARCHAR(100) NOT NULL,
        descripcion VARCHAR(255),
        id_categoria INT NOT NULL,
        cantidad INT,
        FOREIGN KEY (id_categoria) REFERENCES categorias(id_categoria)
      );
      
      `);
    res.json({status: 200, payload: 'Tablas creadas'});
  } catch (error) {
    console.log(error);
    res.status(400).json({status: 400, payload: 'Error al crear las tablas'});
  }
}

export const createData = async (req, res) => {
  try {

    await pool.query(`

        -- 1) CATEGORIAS (5 filas)
        INSERT INTO categorias (nombre) VALUES
          ('Electronica'),
          ('Hogar'),
          ('Ropa'),
          ('Alimentos'),
          ('Libros');

        -- 2) USUARIOS (5 filas)
        INSERT INTO usuarios (username, password, rol, estado_usuario, email) VALUES
          ('admin',  'admin123',  'admin', 'A', 'admin@tienda.com'),
          ('juan',   'juan1234',  'user',  'A', 'juan@correo.com'),
          ('mili',   'mili2025',  'user',  'A', 'mili@killasoft.com'),
          ('carla',  'carla111',  'user',  'I', 'carla@mail.com'),
          ('leo',    'leo987',    'user',  'A', 'leo@mail.com');

        -- 3) PRODUCTOS (5 filas)
        -- Nota: usamos subconsultas para tomar el id_categoria correcto por nombre.
        INSERT INTO productos (nombre, descripcion, id_categoria, cantidad) VALUES
          ('Smartphone X',      'Pantalla 6.5", 128GB', (SELECT id_categoria FROM categorias WHERE nombre='Electronica'), 10),
          ('Cafetera Basic',    'Goteo 600ml',           (SELECT id_categoria FROM categorias WHERE nombre='Hogar'),       15),
          ('Remera Unisex',     'Algodon talle M',       (SELECT id_categoria FROM categorias WHERE nombre='Ropa'),        25),
          ('Fideos Spaghetti',  'Paquete 500g',          (SELECT id_categoria FROM categorias WHERE nombre='Alimentos'),   40),
          ('Novela Clasica',    'Edicion bolsillo',      (SELECT id_categoria FROM categorias WHERE nombre='Libros'),      12);
  
        `);
    
    res.json({status: 200, payload: 'Datos insertados'});
  } catch (error) {
    console.log(error);
    res.status(400).json({status: 400, payload: error.sqlMessage || 'Error al insertar los datos'});
  }
}