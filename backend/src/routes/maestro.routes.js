// src/routes/maestros.routes.js
const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const { verificarMaestro } = require("../middlewares/auth.middleware");

/**
 * GET /api/maestros/mis-grados
 * Devuelve los grados (únicos) donde el maestro imparte alguna materia.
 */
router.get("/mis-grados", verificarMaestro, async (req, res) => {
  try {
    const maestroId = req.user?.id_usuario;
    const [rows] = await pool.query(`
      SELECT DISTINCT g.id_grado, g.nombre AS grado, g.seccion
      FROM materias_maestros mm
      JOIN materias m ON m.id_materia = mm.materia_id
      JOIN grados   g ON g.id_grado   = m.grado_id
      WHERE mm.maestro_id = ?
      ORDER BY g.nombre, g.seccion
    `, [maestroId]);

    res.json(rows);
  } catch (err) {
    console.error("[GET /mis-grados] error:", err);
    res.status(500).json({ msg: "Error al obtener grados" });
  }
});

/**
 * GET /api/maestros/grados/:gradoId/alumnos
 * Devuelve alumnos del grado, validando que el maestro realmente imparte en ese grado.
 */
// src/routes/maestros.routes.js
router.get("/grados/:gradoId/alumnos", verificarMaestro, async (req, res) => {
  try {
    const maestroId = req.user?.id_usuario;
    const { gradoId } = req.params;

    // seguridad: el maestro debe impartir al menos una materia en ese grado
    const [perm] = await pool.query(`
      SELECT 1
      FROM materias_maestros mm
      JOIN materias m ON m.id_materia = mm.materia_id
      WHERE mm.maestro_id = ? AND m.grado_id = ?
      LIMIT 1
    `, [maestroId, gradoId]);
    if (perm.length === 0) return res.status(403).json({ msg: "No autorizado" });

    const [alumnos] = await pool.query(`
      SELECT 
        a.id_alumno,
        a.nombres,
        a.apellidos,
        a.grado_id,
        a.created_at
      FROM alumnos a
      WHERE a.grado_id = ?
      ORDER BY a.apellidos, a.nombres
    `, [gradoId]);

    res.json(alumnos);
  } catch (err) {
    console.error("[GET /grados/:gradoId/alumnos] error:", err);
    res.status(500).json({ msg: "Error al obtener alumnos" });
  }
});


module.exports = router;
