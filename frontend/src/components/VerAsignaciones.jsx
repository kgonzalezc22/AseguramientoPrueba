import { useState, useEffect } from "react";
import axios from "axios";

export function VerAsignaciones() {
  const [asignaciones, setAsignaciones] = useState([]);
  const [mensaje, setMensaje] = useState("");

  const coloresMaestros = [
    "from-purple-200 to-purple-300",
    "from-blue-200 to-blue-300",
    "from-green-200 to-green-300",
    "from-yellow-200 to-yellow-300",
    "from-pink-200 to-pink-300",
    "from-indigo-200 to-indigo-300",
    "from-red-200 to-red-300",
    "from-teal-200 to-teal-300",
  ];

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get("http://localhost:4000/api/materias/asignadas", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setAsignaciones(res.data))
      .catch(() => setMensaje("❌ Error cargando asignaciones"));
  }, []);

  // Agrupar asignaciones por maestro
  const maestrosMap = asignaciones.reduce((acc, a) => {
    if (!acc[a.maestro]) acc[a.maestro] = [];
    acc[a.maestro].push(a);
    return acc;
  }, {});

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-center text-blue-600">
        🎓 Materias Asignadas a Maestros
      </h2>

      {mensaje && (
        <p className="bg-red-100 text-red-700 p-3 rounded mb-6 text-center font-semibold shadow-sm">
          {mensaje}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(maestrosMap).map(([maestro, materias], idx) => {
          const color = coloresMaestros[idx % coloresMaestros.length];

          return (
            <div
              key={maestro}
              className={`bg-gradient-to-r ${color} rounded-xl shadow-lg p-5 border border-gray-200 transition hover:shadow-xl`}
            >
              {/* Encabezado maestro */}
              <h3 className="text-xl font-bold text-white mb-4 text-center">
                👩‍🏫 {maestro}
              </h3>

              {/* Materias */}
              <div className="space-y-3">
                {materias.map((m, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg p-3 shadow-sm border border-gray-200"
                  >
                    <p className="font-semibold text-gray-800">{m.materia}, {m.grado}, {m.seccion} </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
