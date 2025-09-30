const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET /api/grados
router.get("/", async (req, res) => {
  try {
    const [grados] = await db.query("SELECT * FROM grados");
    res.json(grados);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Error al obtener grados" });
  }
});

module.exports = router;
