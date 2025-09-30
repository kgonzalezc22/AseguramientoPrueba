const express = require('express');
const cors = require('cors');
const app = express();
const port = 4000;

// Configurar CORS para tu frontend
app.use(cors({
  origin: 'http://localhost:5173', // el puerto donde corre tu frontend
  credentials: true                 // permite enviar cookies si usas sesión
}));

app.use(express.json());

const authRoutes = require('./routes/auth.routes');
const usuariosRoutes = require('./routes/usuarios.routes');
const alumnosRoutes = require('./routes/alumnos.routes');
const gradosRoutes = require("./routes/grados.routes");
const materiasRoutes = require("./routes/materias.routes");
const tareasRoutes = require("./routes/tareas.routes");
const maestroRoutes = require("./routes/maestro.routes")

// Rutas
app.use("/api/materias", materiasRoutes);
app.use("/api/grados", gradosRoutes);
app.use('/api/alumnos', alumnosRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use("/api/tareas", tareasRoutes);
app.use("/api/maestros", maestroRoutes);

// Test básico
app.get('/', (req, res) => {
  res.send('🚀 Backend corriendo correctamente');
});

app.listen(port, () => console.log(`🚀 Backend corriendo en http://localhost:${port}`));
