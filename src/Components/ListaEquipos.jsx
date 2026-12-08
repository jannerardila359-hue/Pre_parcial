import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";

// Muestra los equipos de la colección "equipos".
// Recibe por props "onSeleccionar": una función que le pasa el padre (App)
// para avisarle qué equipo eligió el usuario.
const ListaEquipos = ({ onSeleccionar }) => {
  const [equipos, setEquipos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // El arreglo vacío [] hace que el efecto se ejecute UNA sola vez,
  // cuando el componente aparece. Sin él, se volvería a leer Firestore
  // en cada render (y setEquipos provocaría un ciclo infinito).
  useEffect(() => {
    // useEffect no puede ser async directamente, por eso definimos
    // la función async adentro y luego la llamamos.
    const obtenerEquipos = async () => {
      try {
        const snapshot = await getDocs(collection(db, "equipos"));
        // doc.id viene aparte de los datos, por eso lo unimos con ...doc.data()
        const datos = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setEquipos(datos);
      } catch (err) {
        console.error(err);
        setError("No se pudieron cargar los equipos.");
      } finally {
        setCargando(false);
      }
    };

    obtenerEquipos();
  }, []);

  return (
    <section className="panel">
      <h2>Equipos</h2>

      {cargando && <p className="mensaje">Cargando equipos...</p>}
      {error && <p className="mensaje error">{error}</p>}
      {!cargando && !error && equipos.length === 0 && (
        <p className="mensaje">No hay equipos registrados.</p>
      )}

      <ul className="lista-equipos">
        {/* key ayuda a React a identificar cada elemento de la lista
            y actualizar solo el que cambia. Usamos el id de Firestore. */}
        {equipos.map((equipo) => {
          const disponible = equipo.estado === "Disponible";
          return (
            <li key={equipo.id} className="equipo">
              <span className="equipo-nombre">{equipo.nombre}</span>
              <span className="equipo-categoria">{equipo.categoria}</span>
              <span className={`estado ${disponible ? "disponible" : "no-disponible"}`}>
                {equipo.estado}
              </span>
              <button onClick={() => onSeleccionar(equipo)} disabled={!disponible}>
                Seleccionar para préstamo
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default ListaEquipos;
