
// Asignar maestro a materia
// src/routes/materias.routes.js
const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const { verificarAdminODirector } = require('../middlewares/auth.middleware');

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

module.exports = router;
