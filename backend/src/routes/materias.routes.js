// src/routes/materias.routes.js
const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const { verificarAdminODirector, verificarMaestro } = require('../middlewares/auth.middleware');

// Crear materia
router.post("/", verificarAdminODirector, async (req, res) => {
  const { nombre, grado_id } = req.body;
  if (!nombre || !grado_id) return res.status(400).json({ msg: "Faltan datos" });

  try {
    const [resultado] = await pool.query(
      "INSERT INTO materias (nombre, grado_id) VALUES (?, ?)",
      [nombre, grado_id]
    );
    res.json({ id: resultado.insertId, nombre, grado_id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Error al crear materia" });
  }
});

// Obtener todos los grados
router.get("/grados", verificarAdminODirector, async (req, res) => {
  try {
    const [grados] = await pool.query("SELECT id_grado, nombre, seccion FROM grados");
    res.json(grados);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Error al cargar grados" });
  }
});

// Obtener materias por grado
router.get("/por-grado/:gradoId", verificarAdminODirector, async (req, res) => {
  const { gradoId } = req.params;
  try {
    const [materias] = await pool.query(
      "SELECT * FROM materias WHERE grado_id = ?",
      [gradoId]
    );
    res.json(materias);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Error al obtener materias" });
  }
});


// POST /api/materias/asignar
router.post("/asignar", verificarAdminODirector, async (req, res) => {
  const { maestroId, materiaId } = req.body;
  if (!maestroId || !materiaId) return res.status(400).json({ msg: "Faltan datos" });

  try {
    await pool.query(
      "INSERT INTO materias_maestros (maestro_id, materia_id) VALUES (?, ?)",
      [maestroId, materiaId]
    );
    res.json({ msg: "✅ Maestro asignado correctamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "❌ Error al asignar maestro" });
  }
});

router.get("/asignadas", verificarAdminODirector, async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT mm.id, u.nombre AS maestro, m.nombre AS materia, g.nombre AS grado, g.seccion
      FROM materias_maestros mm
      JOIN usuarios u ON mm.maestro_id = u.id_usuario
      JOIN materias m ON mm.materia_id = m.id_materia
      JOIN grados g ON m.grado_id = g.id_grado
      ORDER BY u.nombre, g.nombre
    `);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "❌ Error al obtener materias asignadas" });
  }
});

router.get("/asignadas/mias", verificarMaestro, async (req, res) => {
  try {
    const maestroId = req.user?.id_usuario; // normalizado
    if (!maestroId) return res.status(400).json({ msg: "No se pudo determinar el maestro desde el token" });

    const [rows] = await pool.query(`
      SELECT 
        m.id_materia AS materia_id,
        m.nombre     AS materia_nombre,
        g.nombre     AS grado,
        g.seccion
      FROM materias_maestros mm
      JOIN materias m ON m.id_materia = mm.materia_id
      JOIN grados   g ON g.id_grado   = m.grado_id
      WHERE mm.maestro_id = ?
      ORDER BY g.nombre, m.nombre
    `, [maestroId]);

    res.json(rows);
  } catch (err) {
    console.error("Error /asignadas/mias:", err);
    res.status(500).json({ error: "Error al cargar mis materias" });
  }
});


module.exports = router;
