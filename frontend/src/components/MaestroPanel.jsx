// src/components/MaestroPanel.jsx
import { useState } from "react";
import MateriasAsignadas from "./MateriasAsignadas";
import MisGrados from "./MisGrados"; // <-- asegúrate de que el archivo exista y la ruta sea correcta

export default function MaestroPanel({ usuario, onLogout }) {
  const [activeTab, setActiveTab] = useState("materias");
  const [menuAbierto, setMenuAbierto] = useState(false);

  // >>> DEFINE maestroId <<<
  const maestroId = usuario?.maestroId ?? usuario?.id ?? null;

  const ItemMenu = ({ id, label, icon }) => (
    <div
      onClick={() => {
        setActiveTab(id);
        setMenuAbierto(false);
      }}
      style={{
        padding: "10px 20px",
        color: "#fff",
        cursor: "pointer",
        backgroundColor: activeTab === id ? "#0056b3" : "#007bff",
        whiteSpace: "nowrap",
        display: "flex",
        alignItems: "center",
        gap: 8,
        borderBottom: "1px solid rgba(255,255,255,.15)",
      }}
    >
      <span style={{ fontSize: 18 }}>{icon}</span> {label}
    </div>
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Arial" }}>
      <div style={{ flex: 1, padding: 20, maxWidth: 1100, margin: "0 auto" }}>
        <h2 style={{ marginBottom: 4 }}>👨‍🏫 Panel de Maestro</h2>
        <p style={{ marginTop: 0, color: "#555" }}>
          Bienvenido, <b>{usuario?.nombre || "Invitado"}</b>
        </p>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 8, margin: "12px 0 16px" }}>
          <button
            onClick={() => setActiveTab("materias")}
            style={{
              padding: "8px 12px",
              borderRadius: 8,
              border: "1px solid #e5e7eb",
              background: activeTab === "materias" ? "#1e88e5" : "#f1f5f9",
              color: activeTab === "materias" ? "#fff" : "#111",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            📖 Materias asignadas
          </button>
          <button
            onClick={() => setActiveTab("grados")}
            style={{
              padding: "8px 12px",
              borderRadius: 8,
              border: "1px solid #e5e7eb",
              background: activeTab === "grados" ? "#1e88e5" : "#f1f5f9",
              color: activeTab === "grados" ? "#fff" : "#111",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            👥 Alumnos por grado
          </button>
        </div>

        {/* Contenido */}
        {activeTab === "materias" && <MateriasAsignadas />}

            {activeTab === "grados" && (
        <MisGrados titulo="Mis grados y secciones" />
      )}
      </div>

      {/* Menú flotante */}
      <div style={{ position: "fixed", right: 20, top: 20 }}>
        <div
          onClick={() => setMenuAbierto(!menuAbierto)}
          style={{
            width: 50, height: 50, borderRadius: "50%",
            backgroundColor: "#007bff",
            display: "flex", flexDirection: "column",
            justifyContent: "center", alignItems: "center",
            cursor: "pointer", boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
          }}
          title="Menú"
        >
          <span style={{ width: 20, height: 2, backgroundColor: "#fff", margin: "3px 0" }} />
          <span style={{ width: 20, height: 2, backgroundColor: "#fff", margin: "3px 0" }} />
          <span style={{ width: 20, height: 2, backgroundColor: "#fff", margin: "3px 0" }} />
        </div>

        {menuAbierto && (
          <div
            style={{
              position: "absolute", top: 60, right: 0,
              backgroundColor: "#007bff", borderRadius: 10,
              overflow: "hidden", boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
              minWidth: 230,
            }}
          >
            <ItemMenu id="materias" label="Ver materias asignadas" icon="📖" />
            <ItemMenu id="grados" label="Ver alumnos por grado" icon="👥" />
          </div>
        )}
      </div>

      {/* Cerrar sesión */}
      <div
        onClick={onLogout}
        style={{
          position: "fixed", left: 20, bottom: 20,
          width: 100, height: 44, borderRadius: 22,
          backgroundColor: "#dc3545", display: "flex",
          justifyContent: "center", alignItems: "center",
          color: "#fff", fontWeight: "bold", fontSize: 14,
          cursor: "pointer", boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
          textAlign: "center",
        }}
        title="Cerrar sesión"
      >
        Cerrar sesión
      </div>
    </div>
  );
}
