const mysql = require('mysql2/promise');

// ✅ Conexión directa a MySQL sin .env
const pool = mysql.createPool({
  host: 'localhost',
  port: '3307',
  user: 'root',
  password: '',   // 🔑 coloca tu contraseña aquí si tu MySQL tiene
  database: 'control_notas',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;
