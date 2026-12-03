import './App.css'
import { studio, rooms, members, trainers } from './data/studioData.js';

function App() {
  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <p className="studio-name">{studio.name}</p>
        <h1>Yönetim Paneli</h1>
      </header>

      <section className="stats" aria-label="Stüdyo Özeti">
        {/* 1. Kart: Salon */}
        <article className="card">
          <div className="title">
            <span>
              <svg width="20" fill="currentColor" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 20V4h16v16h-2V6H6v14H4zm5-4h6v-2H9v2zm0-4h6v-2H9v2z" />
              </svg>
            </span>
            <p className="title-text">Salon</p>
            <p className="percent">Aktif</p>
          </div>
          <div className="data">
            <p>{rooms.length}</p>
            <div className="range">
              <div className="fill fill-salon"></div>
            </div>
          </div>
        </article>

        {/* 2. Kart: Üye */}
        <article className="card">
          <div className="title">
            <span>
              <svg width="20" fill="currentColor" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 8a7 7 0 0 1 14 0H5z" />
              </svg>
            </span>
            <p className="title-text">Üye</p>
            <p className="percent">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1792 1792" fill="currentColor" height="16" width="16">
                <path d="M1408 1216q0 26-19 45t-45 19h-896q-26 0-45-19t-19-45 19-45l448-448q19-19 45-19t45 19l448 448q19 19 19 45z"></path>
              </svg>
              Kayıtlı
            </p>
          </div>
          <div className="data">
            <p>{members.length}</p>
            <div className="range">
              <div className="fill fill-uye"></div>
            </div>
          </div>
        </article>

        {/* 3. Kart: Eğitmen */}
        <article className="card">
          <div className="title">
            <span>
              <svg width="20" fill="currentColor" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2l9 4.5v4.5c0 5.25-3.84 10.17-9 11.4-5.16-1.23-9-6.15-9-11.4V6.5L12 2z" />
              </svg>
            </span>
            <p className="title-text">Eğitmen</p>
            <p className="percent">Görevde</p>
          </div>
          <div className="data">
            <p>{trainers.length}</p>
            <div className="range">
              <div className="fill fill-egitmen"></div>
            </div>
          </div>
        </article>
      </section>

      {/* Ek Uygulama: Bugünün Ders Programı */}
      <section className="schedule-section" aria-label="Bugünün Ders Programı">
        <h2>Bugünün Ders Programı</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Saat</th>
                <th>Ders</th>
                <th>Salon</th>
                <th>Eğitmen</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>17.00</td>
                <td>Reformer</td>
                <td>{rooms[0]}</td>
                <td>Ece</td>
              </tr>
              <tr>
                <td>18.00</td>
                <td>Hip Hop</td>
                <td>{rooms[1]}</td>
                <td>Deniz</td>
              </tr>
              <tr>
                <td>19.00</td>
                <td>Yoga</td>
                <td>{rooms[2]}</td>
                <td>Mert</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default App