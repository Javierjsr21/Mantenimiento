import { useEffect, useState } from "react";
import { getMantenimientos } from "../services/mantenimientoService";

function MantenimientoList() {
  const [data, setData] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await getMantenimientos();
    setData(res.data);
  };

  return (
    <div>
      <h3>Listado de mantenimientos</h3>
      <ul>
        {data.map(m => (
          <li key={m.id}>
            {m.tipoMantenimiento} - {m.equipo}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MantenimientoList;
