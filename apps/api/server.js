const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 3000;
const APP_VERSION = process.env.APP_VERSION || 'v1.0.0';

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 5432),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

app.use(cors());
app.use(express.json());

pool.on('error', (error) => {
  console.error('Unexpected PostgreSQL pool error:', error);
});

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({ status: 'ok', version: APP_VERSION });
  } catch (error) {
    console.error('Health check failed:', error);
    res.status(500).json({ status: 'error', version: APP_VERSION });
  }
});

app.get('/api/products', async (req, res) => {
  try {
    let calculation = 0;
    for (let i = 0; i < 500000; i += 1) {
      calculation += Math.sqrt(i);
    }
    void calculation;

    const result = await pool.query('SELECT * FROM products ORDER BY id DESC');
    res.json({
      version: APP_VERSION,
      count: result.rows.length,
      products: result.rows,
    });
  } catch (error) {
    console.error('Could not load products:', error);
    res.status(500).json({ error: 'No se pudieron cargar los productos.' });
  }
});

app.post('/api/products', async (req, res) => {
  const { name, price } = req.body || {};
  const numericPrice = Number(price);
  const productName = typeof name === 'string' ? name.trim() : '';

  if (
    productName.length === 0 ||
    productName.length > 100 ||
    price === undefined ||
    price === null ||
    (typeof price === 'string' && price.trim().length === 0) ||
    !Number.isFinite(numericPrice)
  ) {
    return res.status(400).json({ error: 'Se requiere un nombre y un precio válido.' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO products (name, price) VALUES ($1, $2) RETURNING *',
      [productName, numericPrice],
    );
    return res.status(201).json({ version: APP_VERSION, product: result.rows[0] });
  } catch (error) {
    console.error('Could not create product:', error);
    return res.status(500).json({ error: 'No se pudo crear el producto.' });
  }
});

async function start() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        price NUMERIC(10, 2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    app.listen(PORT, () => {
      console.log(`Andes Market API ${APP_VERSION} escuchando en el puerto ${PORT}`);
    });
  } catch (error) {
    console.error('Could not initialize the database:', error);
    process.exitCode = 1;
    await pool.end();
  }
}

start();
