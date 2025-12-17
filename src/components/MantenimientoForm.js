import { useState } from "react";
import { createMantenimiento } from "../services/mantenimientoService";

function MantenimientoForm({ onCreated }) {
  const [form, setForm] = useState({
    tipoMantenimiento: "",
    equipo: "",
    fechaMantenimiento: "",
    descripcion: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createMantenimiento(form);
    alert("Mantenimiento registrado");
    onCreated();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Registrar mantenimiento</h3>

      <input name="tipoMantenimiento" placeholder="Tipo" onChange={handleChange} />
      <input name="equipo" placeholder="Equipo" onChange={handleChange} />
      <input type="date" name="fechaMantenimiento" onChange={handleChange} />
      <input name="descripcion" placeholder="Descripción" onChange={handleChange} />

      <button>Guardar</button>
    </form>
  );
}

export default MantenimientoForm;
