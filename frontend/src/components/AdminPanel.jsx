import { useState } from "react";
import { CrearUsuario } from "./CrearUsuario";
import { VerUsuarios } from "./VerUsuarios";
import { CrearMateria } from "./CrearMateria";
import { VerMaterias } from "./VerMaterias";
import { CrearAlumno } from "./CrearAlumno";
import { VerAlumnos } from "./VerAlumnos";
import { AsignarMaterias } from "./AsignarMaterias"; // <-- Importamos el nuevo componente
import { VerAsignaciones } from "./VerAsignaciones"; 

export default function AdminPanel({ usuario, onLogout }) {
  const [activeTab, setActiveTab] = useState(null);
  const [mensaje, setMensaje] = useState("");
  const [menuAbierto, setMenuAbierto] = useState(false);

  const opciones = [
    { id: "crear-director", label: "Crear Director" },
    { id: "ver-directores", label: "Ver Directores" },
    { id: "crear-maestro", label: "Crear Maestro" },
    { id: "ver-maestros", label: "Ver Maestros" },
    { id: "crear-alumno", label: "Crear Alumno" },
    { id: "ver-alumnos", label: "Ver Alumnos por Grado" },
    { id: "crear-materia", label: "Crear Materia" },
    { id: "ver-materias", label: "Ver Materias por Grado" },
    { id: "asignar-materias", label: "Asignar Materia a Maestro" }, // <-- Nuevo módulo
    { id: "ver-asignaciones", label: "Ver Materias Asignadas" }
  ];

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "Arial" }}>
      {/* Contenido principal */}
      <div style={{ flex: 1, padding: "20px" }}>
        <h2>👑 Panel de Administrador</h2>
        <p>Bienvenido, {usuario.nombre}</p>

        {/* Contenedor del módulo activo */}
        {activeTab && (
          <div style={{ border: "1px solid #ccc", padding: "20px", borderRadius: "5px" }}>
            {activeTab === "crear-director" && <CrearUsuario rol="director" setMensaje={setMensaje} />}
            {activeTab === "ver-directores" && <VerUsuarios rol="director" />}
            {activeTab === "crear-maestro" && <CrearUsuario rol="maestro" setMensaje={setMensaje} />}
            {activeTab === "ver-maestros" && <VerUsuarios rol="maestro" />}
            {activeTab === "crear-alumno" && <CrearAlumno rol="alumno" setMensaje={setMensaje} />}
            {activeTab === "ver-alumnos" && <VerAlumnos rol="alumno" />}
            {activeTab === "crear-materia" && <CrearMateria setMensaje={setMensaje} />}
            {activeTab === "ver-materias" && <VerMaterias />}
            {activeTab === "asignar-materias" && <AsignarMaterias setMensaje={setMensaje} />} {/* <-- Componente */}
            {activeTab === "ver-asignaciones" && <VerAsignaciones />}
          </div>
        )}

        <p>{mensaje}</p>
      </div>

      {/* Botón circular menú */}
      <div style={{ position: "relative" }}>
        <div
          onClick={() => setMenuAbierto(!menuAbierto)}
          style={{
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            backgroundColor: "#007bff",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            cursor: "pointer",
            position: "fixed",
            right: "20px",
            top: "20px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
          }}
        >
          <span style={{ width: "20px", height: "2px", backgroundColor: "#fff", margin: "3px 0" }} />
          <span style={{ width: "20px", height: "2px", backgroundColor: "#fff", margin: "3px 0" }} />
          <span style={{ width: "20px", height: "2px", backgroundColor: "#fff", margin: "3px 0" }} />
        </div>

        {/* Menú desplegable */}
        {menuAbierto && (
          <div
            style={{
              position: "fixed",
              right: "20px",
              top: "80px",
              backgroundColor: "#007bff",
              borderRadius: "10px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
              overflow: "hidden",
            }}
          >
            {opciones.map((op) => (
              <div
                key={op.id}
                onClick={() => {
                  setActiveTab(op.id);
                  setMenuAbierto(false);
                }}
                style={{
                  padding: "10px 20px",
                  color: "#fff",
                  cursor: "pointer",
                  borderBottom: "1px solid rgba(255,255,255,0.2)",
                  backgroundColor: activeTab === op.id ? "#0056b3" : "#007bff",
                }}
              >
                {op.label}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Botón Cerrar Sesión */}
      <div
        onClick={onLogout}
        style={{
          position: "fixed",
          left: "20px",
          bottom: "20px",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          backgroundColor: "#dc3545",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#fff",
          fontWeight: "bold",
          fontSize: "14px",
          cursor: "pointer",
          boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
          textAlign: "center",
        }}
      >
        Cerrar sesión
      </div>
    </div>
  );
}
