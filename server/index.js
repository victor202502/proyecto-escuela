const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

// Crear la aplicación Express
const app = express();
const port = 5000; // Usaremos el puerto 5000 para el backend

// Middleware
app.use(cors()); // Habilita CORS para todas las rutas
app.use(express.json()); // Permite al servidor entender JSON

// Configuración de la conexión a la base de datos
const db = mysql.createPool({
    host: 'localhost',
    user: 'root',      // Usuario por defecto en XAMPP
    password: '',      // Contraseña por defecto en XAMPP es vacía
    database: 'proyecto_db' // El nombre de tu base de datos
}).promise(); // Usamos .promise() para poder usar async/await

// Ruta de prueba para obtener todos los usuarios
app.get('/api/usuarios', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM usuarios');
        res.json(rows);
    } catch (error) {
        console.error("Error al obtener usuarios:", error);
        res.status(500).send('Error en el servidor');
    }
});

// Iniciar el servidor
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});