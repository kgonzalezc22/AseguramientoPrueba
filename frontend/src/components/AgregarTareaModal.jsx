import { useState } from "react";

export default function AgregarTareaModal({ open, onClose, materia }) {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [fechaEntrega, setFechaEntrega] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);
  const [error, setError] = useState(null);

  if (!open || !materia) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg(null);
    setError(null);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:4000/api/tareas", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          materia_id: materia.materia_id,
          titulo,
          descripcion: descripcion || null,
          fecha_entrega: fechaEntrega || null,
        }),
      });

      const text = await res.text();
      if (!res.ok) throw new Error(text || "Error al crear tarea");

      setMsg("✅ Tarea creada correctamente");
      setTitulo("");
      setDescripcion("");
      setFechaEntrega("");
    } catch (err) {
      setError(err.message || "Error desconocido");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h2 style={styles.title}>➕ Agregar tarea – {materia.materia_nombre}</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Campo título */}
          <div>
            <label style={styles.label}>Título *</label>
            <input
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
              style={styles.input}
              placeholder="Ej. Guía de ejercicios 1"
            />
          </div>

          {/* Campo descripción */}
          <div>
            <label style={styles.label}>Descripción</label>
            <textarea
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              rows={3}
              style={styles.textarea}
              placeholder="Instrucciones, recursos, criterios…"
            />
          </div>

          {/* Campo fecha */}
          <div>
            <label style={styles.label}>Fecha de entrega</label>
            <input
              type="date"
              value={fechaEntrega}
              onChange={(e) => setFechaEntrega(e.target.value)}
              style={styles.input}
            />
          </div>

          {/* Mensajes */}
          {msg && <div style={styles.success}>{msg}</div>}
          {error && <div style={styles.error}>{error}</div>}

          {/* Botones */}
          <div style={styles.actions}>
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              style={styles.secondaryBtn}
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              style={styles.primaryBtn}
            >
              {loading ? "Guardando..." : "Guardar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// 🎨 Estilos profesionales
const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.45)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1100,
    padding: "16px",
  },
  modal: {
    width: "100%",
    maxWidth: 520,
    background: "#fff",
    borderRadius: 14,
    padding: "32px",
    boxShadow: "0 12px 40px rgba(0,0,0,0.15)",
    animation: "fadeIn 0.25s ease",
    fontFamily: "system-ui, sans-serif",
  },
  title: {
    margin: 0,
    marginBottom: 22,
    fontSize: 20,
    fontWeight: 700,
    color: "#1f2937",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  label: {
    fontSize: 14,
    fontWeight: 600,
    color: "#374151",
    marginBottom: 6,
    display: "block",
  },
  input: {
    width: "100%",
    padding: "10px 5px",
    borderRadius: 10,
    border: "1px solid #d1d5db",
    fontSize: 15,
    outline: "none",
    transition: "border 0.2s, box-shadow 0.2s",
  },
  textarea: {
    width: "100%",
    minHeight: 100,
    padding: "10px 5px",
    borderRadius: 10,
    border: "1px solid #d1d5db",
    fontSize: 15,
    outline: "none",
    resize: "vertical",
    transition: "border 0.2s, box-shadow 0.2s",
  },
  inputFocus: {
    border: "1px solid #2563eb",
    boxShadow: "0 0 0 2px rgba(37,99,235,0.2)",
  },
  actions: {
    marginTop: 26,
    display: "flex",
    justifyContent: "flex-end",
    gap: "14px",
  },
  secondaryBtn: {
    padding: "10px 20px",
    borderRadius: 10,
    border: "1px solid #d1d5db",
    background: "#f9fafb",
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 500,
    color: "#374151",
    transition: "all 0.2s",
  },
  primaryBtn: {
    padding: "10px 20px",
    borderRadius: 10,
    border: "none",
    background: "#2563eb",
    color: "#fff",
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 600,
    transition: "background 0.2s",
  },
  success: {
    fontSize: 14,
    color: "#16a34a",
    fontWeight: 500,
  },
  error: {
    fontSize: 14,
    color: "#dc2626",
    fontWeight: 500,
  },
};
