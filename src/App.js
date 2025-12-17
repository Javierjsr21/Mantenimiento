import MantenimientoForm from "./components/MantenimientoForm";
import MantenimientoList from "./components/MantenimientoList";

function App() {
  return (
    <div>
      <MantenimientoForm onCreated={() => window.location.reload()} />
      <MantenimientoList />
    </div>
  );
}

export default App;
