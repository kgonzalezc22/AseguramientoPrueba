const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { verificarAdmin, verificarDirector, verificarAdminODirector } = require('../middlewares/auth.middleware');

// POST /api/alumnos
router.post('/', verificarAdminODirector ,async (req, res) => {
  try {
    const { nombres, apellidos, grado_id } = req.body;

    if (!nombres || !apellidos || !grado_id) {
      return res.status(400).json({ msg: 'Faltan datos obligatorios' });
    }

    await db.query(
      'INSERT INTO alumnos (nombres, apellidos, grado_id) VALUES (?, ?, ?)',
      [nombres, apellidos, grado_id]
    );

    res.json({ msg: '✅ Alumno creado correctamente' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: '❌ Error al crear alumno' });
  }
});

// GET /api/alumnos
router.get("/", verificarAdminODirector, async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT a.id_alumno, a.nombres, a.apellidos, g.nombre AS grado_nombre
      FROM alumnos a
      JOIN grados g ON a.grado_id = g.id_grado
    `);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Error al obtener alumnos" });
  }
});
module.exports = router;


