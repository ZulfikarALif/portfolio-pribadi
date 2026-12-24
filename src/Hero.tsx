export default function Hero() {
  return (
    <section className="hero2" id="home">
      <nav className="navbar">
        <h2>Alip.</h2>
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
        <p className="hero2-side">
          Halo, saya <strong>Zulfikar Alip.</strong> Mahasiswa Informatika
          yang membangun website dan mengolah data.
        </p>

        <div className="hero2-photo">
          <img src="/aliff.JPG" alt="Foto Zulfikar Alip" />
        </div>

        <div className="hero2-end">
          <a className="hero2-round" href="#projects">Lihat Proyek</a>
        </div>
      </div>
    </section>
  );
}
