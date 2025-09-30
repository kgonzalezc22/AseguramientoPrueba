const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const db = require('../config/db'); // apunta a src/db.js
const { verificarAdmin, verificarAdminODirector } = require('../middlewares/auth.middleware'); // opcional, para proteger ruta

// POST /api/usuarios
router.post('/', verificarAdminODirector, async (req, res) => {
  try {
    const { nombre, correo, contraseña, rol } = req.body;

    if (!['director', 'maestro', 'alumno'].includes(rol)) {
      return res.status(400).json({ msg: 'Rol no permitido' });
    }

    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(contraseña, salt);

    await db.query(
      'INSERT INTO usuarios (nombre, correo, contraseña, rol) VALUES (?, ?, ?, ?)',
      [nombre, correo, hash, rol]
    );

    res.json({ msg: '✅ Usuario creado correctamente' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: '❌ Error al crear usuario' });
  }
});

// GET /api/usuarios?rol=director
router.get('/', verificarAdminODirector, async (req, res) => {
  try {
    const rol = req.query.rol; // ejemplo: ?rol=director
    if (!['director', 'maestro', 'alumno'].includes(rol)) {
      return res.status(400).json({ msg: 'Rol no permitido' });
    }

    const [rows] = await db.query('SELECT id_usuario, nombre, correo, rol FROM usuarios WHERE rol = ?', [rol]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Error al obtener usuarios' });
  }
});



module.exports = router;
