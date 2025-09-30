import { useEffect, useState } from "react";

export function VerAlumnos() {
  const [alumnos, setAlumnos] = useState([]);
  const [grados, setGrados] = useState([]);
  const [gradoSeleccionado, setGradoSeleccionado] = useState("");
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const fetchAlumnos = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setMensaje("❌ No hay token de sesión. Inicia sesión de nuevo.");
          return;
        }

        const res = await fetch("http://localhost:4000/api/alumnos", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();

        if (res.ok) {
          setAlumnos(data);
          const gradosUnicos = [...new Set(data.map((a) => a.grado_nombre))];
          setGrados(gradosUnicos);
          setGradoSeleccionado(gradosUnicos[0] || "");
        } else {
          setMensaje(`❌ ${data.msg || "Error al obtener alumnos"}`);
        }
      } catch (err) {
        console.error(err);
        setMensaje("❌ Error de conexión con el backend");
      }
    };

    fetchAlumnos();
  }, []);

  const alumnosFiltrados = alumnos.filter(a => a.grado_nombre === gradoSeleccionado);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ marginBottom: "20px" }}>👨‍🎓 Alumnos del Colegio</h2>
      {mensaje && <p style={{ color: "red" }}>{mensaje}</p>}

      {/* Selector de grado */}
      {grados.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <label htmlFor="gradoSelect" style={{ marginRight: "10px", fontWeight: "bold" }}>
            Selecciona un grado:
          </label>
          <select
            id="gradoSelect"
            value={gradoSeleccionado}
            onChange={(e) => setGradoSeleccionado(e.target.value)}
            style={{
              padding: "8px 12px",
              borderRadius: "8px",
              border: "1px solid #007bff",
              backgroundColor: "#f0f8ff",
              cursor: "pointer",
            }}
          >
            {grados.map((grado) => (
              <option key={grado} value={grado}>
                {grado}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Panel de alumnos */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "15px" }}>
        {alumnosFiltrados.length > 0 ? (
          alumnosFiltrados.map((alumno) => (
            <div
              key={alumno.id_alumno}
              style={{
                backgroundColor: "#e7f3ff",
                padding: "15px",
                borderRadius: "12px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                transition: "transform 0.2s",
              }}
            >
              <h3 style={{ margin: "0 0 10px 0", color: "#007bff" }}>
                {alumno.nombres} {alumno.apellidos}
              </h3>
              <p style={{ margin: "5px 0", fontWeight: "bold" }}>ID: {alumno.id_alumno}</p>
              <p style={{ margin: "5px 0" }}>Grado: {alumno.grado_nombre}</p>
            </div>
          ))
        ) : (
          <p style={{ gridColumn: "1 / -1", textAlign: "center", color: "#555" }}>
            No hay alumnos en este grado
          </p>
        )}
      </div>
    </div>
  );
}
