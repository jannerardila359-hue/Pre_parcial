import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase/config";

// Formulario para registrar un préstamo en la colección "prestamos".
// Props:
//  - equipo: el equipo seleccionado en ListaEquipos (o null si no hay ninguno)
//  - onGuardado: función del padre para avisar que ya se guardó
const FormularioPrestamo = ({ equipo, onGuardado }) => {
  // Los hooks (useState) SIEMPRE van antes de cualquier return condicional:
  // React exige que se llamen en el mismo orden en cada render.
  const [nombreEstudiante, setNombreEstudiante] = useState("");
  const [codigoEstudiante, setCodigoEstudiante] = useState("");

  if (!equipo) {
    return (
      <section className="panel">
        <h2>Registrar préstamo</h2>
        <p className="mensaje">Selecciona un equipo de la lista para registrar un préstamo.</p>
      </section>
    );
  }

  const handleSubmit = async (e) => {
    // Evita que el navegador recargue la página al enviar el formulario
    // (comportamiento por defecto de <form>), lo que borraría el estado de React.
    e.preventDefault();

    try {
      await addDoc(collection(db, "prestamos"), {
        equipoId: equipo.id,
        equipoNombre: equipo.nombre,
        nombreEstudiante,
        codigoEstudiante,
        fecha: new Date().toISOString(),
      });

      alert("Préstamo registrado correctamente.");
      setNombreEstudiante("");
      setCodigoEstudiante("");
      onGuardado(); // App limpia la selección
    } catch (err) {
      console.error(err);
      alert("Error al registrar el préstamo.");
    }
  };

  return (
    <section className="panel">
      <h2>Registrar préstamo</h2>
      <p className="equipo-seleccionado">
        Equipo: <strong>{equipo.nombre}</strong>
      </p>

      <form onSubmit={handleSubmit}>
        {/* Inputs controlados: el valor vive en el estado (value)
            y cada tecla lo actualiza (onChange). */}
        <div className="campo">
          <label htmlFor="nombreEstudiante">Nombre del estudiante</label>
          <input
            id="nombreEstudiante"
            type="text"
            value={nombreEstudiante}
            onChange={(e) => setNombreEstudiante(e.target.value)}
            required
          />
        </div>

        <div className="campo">
          <label htmlFor="codigoEstudiante">Código del estudiante</label>
          <input
            id="codigoEstudiante"
            type="text"
            value={codigoEstudiante}
            onChange={(e) => setCodigoEstudiante(e.target.value)}
            required
          />
        </div>

        <button type="submit">Registrar préstamo</button>
      </form>
    </section>
  );
};

export default FormularioPrestamo;
