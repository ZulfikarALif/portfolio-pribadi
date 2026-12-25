export default function Hero() {
  return (
    <section className="hero2" id="home">
      <nav className="navbar">
        <div className="nav-links">
          <a href="#profile">Profil</a>
          <a href="#skills">Keahlian</a>
          <a href="#projects">Proyek</a>
          <a href="#certificates">Sertifikat</a>
          <a href="#contact">Kontak</a>
        </div>
      </nav>

      <h1 className="hero2-word">PORTFOLIO</h1>

      <div className="hero2-stage">
        <div className="hero2-side">
          <span className="hero2-kicker">
            <span className="hero2-dot" aria-hidden="true" />
            Open to Work
          </span>

          <div
            className="hero2-roll"
            aria-label="Fokus pada Web App, Olah Data, dan Model AI"
          >
            <div className="hero2-roll-track" aria-hidden="true">
              <span>WEB APP</span>
              <span>OLAH DATA</span>
              <span>MODEL AI</span>
              <span>WEB APP</span>
            </div>
          </div>

          <p className="hero2-tagline">Terus belajar · terus bertumbuh.</p>
        </div>

        <div className="hero2-photo">
          <img src="/aliff.JPG" alt="Foto Zulfikar Alip" />
        </div>

        <div className="hero2-end">
          <a className="hero2-round" href="#projects">
            Lihat Proyek
          </a>
        </div>
      </div>
    </section>
  );
}