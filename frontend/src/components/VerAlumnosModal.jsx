import { useEffect, useState } from "react";
import { apiFetch } from "../api";

export default function VerAlumnosModal({ open, onClose, grado }) {
  const [alumnos, setAlumnos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [q, setQ] = useState("");

  useEffect(() => {
    const cargar = async () => {
      if (!open || !grado) return;
      setLoading(true); setError(null);
      try {
        const data = await apiFetch(`/api/maestros/grados/${grado.id_grado}/alumnos`);
        setAlumnos(Array.isArray(data) ? data : []);
      } catch (e) {
        setError(e.message || "Error al cargar alumnos");
      } finally {
        setLoading(false);
      }
    };
    cargar();
  }, [open, grado?.id_grado]);

  if (!open || !grado) return null;

  const lista = alumnos.filter(a => {
    const text = `${a.apellidos} ${a.nombres}`.toLowerCase();
    return text.includes(q.toLowerCase());
  });

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal__header">
          <h3 className="modal__title">Alumnos — {grado.grado} {grado.seccion}</h3>
          <div className="actions">
            <input
              className="input"
              placeholder="Buscar por nombre o apellido…"
              value={q}
              onChange={(e)=>setQ(e.target.value)}
              style={{ width: 260 }}
            />
            <button className="btn btn--ghost" onClick={onClose}>✖</button>
          </div>
        </div>

        <div className="modal__body">
          {loading && <p>Cargando…</p>}
          {error && <p style={{ color: "crimson" }}>Error: {error}</p>}
          {!loading && !error && (lista.length === 0 ? (
            <p>No hay alumnos.</p>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Apellidos</th>
                  <th>Nombres</th>
                  <th>Creado</th>
                </tr>
              </thead>
              <tbody>
                {lista.map(a => (
                  <tr key={a.id_alumno}>
                    <td>{a.apellidos}</td>
                    <td>{a.nombres}</td>
                    <td>{new Date(a.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
        </div>

        <div className="modal__footer">
          <button className="btn" onClick={onClose}>Cerrar</button>
        </div>
      </div>
    </div>
  );
}
