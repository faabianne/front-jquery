const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3003;

app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

// GET - Obtener préstamos
app.get('/prestamos', async (req, res) => {
    try {
        const resultado = await pool.query('SELECT * FROM prestamos ORDER BY id ASC');
        res.json(resultado.rows);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ error: 'Error al obtener préstamos' });
    }
});

// POST - Insertar préstamo
app.post('/prestamos', async (req, res) => {
    try {
        const { libro_id, usuario_nombre } = req.body;
        const nuevoPrestamo = await pool.query(
            'INSERT INTO prestamos (libro_id, usuario_nombre) VALUES ($1, $2) RETURNING *',
            [libro_id, usuario_nombre]
        );
        res.json(nuevoPrestamo.rows[0]);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ error: 'Error al guardar préstamo' });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 API de Préstamos jalando en el puerto ${PORT}`);
});