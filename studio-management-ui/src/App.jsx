import AppFooter from "./components/AppFooter.jsx";
import Toolbar from "./components/Toolbar.jsx";
import StatCard from "./components/StatCard.jsx";
import "./App.css";
import { studio, rooms, members, trainers, sessions } from "./data/studioData.js";
import ScheduleTable from "./components/Schedule Table.jsx";


function App() {
  return (
    <main className="dashboard">
      <Toolbar className="dashboard-header">
        <p className="studio-name">{studio.name}</p>
        <h1>Yönetim Paneli</h1>
      </Toolbar>
      <section className="stats" aria-label="Stüdyo Özeti">
        <StatCard label="Salon" value={rooms.length} />
        <StatCard label="Eğitmen" value={trainers.length} />
        <StatCard label="Üye" value={members.length} />
      </section>
      <section className="schedule" id="program">
        <h2>Bugünün Ders Programı</h2>
        <ScheduleTable rows={sessions}/>
      </section>
      <AppFooter />
    </main>
  );
}

export default App;
// Kodun iki parçasını ayrı yerlere ekliyoruz yorum satırları konumunu tarif eder jsx içine bu satırları kopyalamaya gerek yok
// app.jsx içinde kapanan ana tag farklıysa footerı mevcut ana kapsayıcının sonuna kopyalayabiliriz.
// ikinci bir appfooter satırı yazarsak ikinci footer görülür tek dosyada tanımlanması yalnız bir kez görüneceği anlamaına gelmez.
// deneme için iki kez kullanıp metni tek dosyadan değiştirebilir. ardından ikinci kullanımı silebiliriz.
