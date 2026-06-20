const express = require('express');
const cors = require('cors');
const app = express();
const pool = require('./src/db');
require('dotenv').config();

app.use(cors()); 
app.use(express.json());

app.get('/', (req, res) => {
  res.send('API de Préstamos funcionando');
});

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => {
  console.log(`🚀 API Préstamos corriendo en puerto ${PORT}`);
});