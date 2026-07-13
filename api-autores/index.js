const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

// GET - Obtener autores
app.get('/autores', async (req, res) => {
    try {
        const resultado = await pool.query('SELECT * FROM autores ORDER BY id ASC');
        res.json(resultado.rows);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ error: 'Error al obtener autores' });
    }
});

// POST - Insertar autor (solo nombre)
app.post('/autores', async (req, res) => {
    try {
        const { nombre } = req.body;
        const nuevoAutor = await pool.query(
            'INSERT INTO autores (nombre) VALUES ($1) RETURNING *',
            [nombre]
        );
        res.json(nuevoAutor.rows[0]);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ error: 'Error al guardar autor' });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 API de Autores jalando en el puerto ${PORT}`);
});