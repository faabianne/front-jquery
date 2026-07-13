const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares (Para que acepte JSON y no bloquee el Frontend)
app.use(cors());
app.use(express.json());

// Conexión a la Base de Datos db_libros
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

// --- RUTAS DE LA API ---

// 1. Obtener todos los libros (GET)
app.get('/libros', async (req, res) => {
    try {
        const resultado = await pool.query('SELECT * FROM libros ORDER BY id ASC');
        res.json(resultado.rows);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ error: 'Error al obtener los libros' });
    }
});

// 2. Insertar un nuevo libro (POST)
app.post('/libros', async (req, res) => {
    try {
        const { titulo, autor_id } = req.body;
        const nuevoLibro = await pool.query(
            'INSERT INTO libros (titulo, autor_id) VALUES ($1, $2) RETURNING *',
            [titulo, autor_id]
        );
        res.json(nuevoLibro.rows[0]);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ error: 'Error al guardar el libro' });
    }
});

// Arrancar el servidor
app.listen(PORT, () => {
    console.log(`🚀 API de Libros jalando en el puerto ${PORT}`);
});