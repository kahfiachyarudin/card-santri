import Santri from "./components/Santri";
import dataSantri from "./data/data.json";

function App() {
  return (
    <div>
      <h1>Profil Santri</h1>

      {dataSantri.map((santri, index) => (
        <Santri
          key={index}
          nama={santri.nama}
          kelas={santri.kelas}
          hobi={santri.hobi}
          aktif={santri.aktif}
        />
      ))}
    </div>
  );
}

export default App;