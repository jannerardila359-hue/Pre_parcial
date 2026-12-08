import { useState } from "react";
import ListaEquipos from "./Components/ListaEquipos";
import FormularioPrestamo from "./Components/FormularioPrestamo";

// App es el componente padre: guarda qué equipo está seleccionado
// y lo comparte con los dos hijos mediante props.
const App = () => {
  const [equipoSeleccionado, setEquipoSeleccionado] = useState(null);

  return (
    <>
      <header className="encabezado">
        <h1>Préstamo rápido de equipos de laboratorio</h1>
        <p>Selecciona un equipo disponible y registra el préstamo.</p>
      </header>

      <main className="contenido">
        {/* Flujo de props: ListaEquipos llama a setEquipoSeleccionado(equipo)
            -> cambia el estado de App -> App vuelve a renderizar
            -> FormularioPrestamo recibe el nuevo "equipo".
            Al guardar, onGuardado lo regresa a null. */}
        <ListaEquipos onSeleccionar={setEquipoSeleccionado} />
        <FormularioPrestamo
          equipo={equipoSeleccionado}
          onGuardado={() => setEquipoSeleccionado(null)}
        />
      </main>
    </>
  );
};

export default App;