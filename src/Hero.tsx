export default function Hero() {
  return (
    <section className="hero2" id="home">
      <nav className="navbar">
        <div className="nav-links">
          <a href="#profile">Profil</a>
          <a href="#skills">Keahlian</a>
          <a href="#projects">Proyek</a>
          <a href="#certificates">Sertifikat</a>
          <a href="#experience">Pengalaman</a>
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

          <div className="hero2-visual" aria-hidden="true">
            <svg
              className="hero2-art"
              viewBox="0 -4 162 76"
              fill="none"
            >
              <defs>
                <clipPath id="heroBarsClip">
                  <rect x="0" y="-4" width="162" height="70" />
                </clipPath>
              </defs>

              <g clipPath="url(#heroBarsClip)">
                <rect
                  className="hero2-bar b1"
                  x="20"
                  y="48"
                  width="20"
                  height="60"
                  rx="10"
                  fill="var(--green)"
                />
                <rect
                  className="hero2-bar b2"
                  x="52"
                  y="40"
                  width="20"
                  height="60"
                  rx="10"
                  fill="var(--green)"
                />
                <rect
                  className="hero2-bar b3"
                  x="84"
                  y="31"
                  width="20"
                  height="60"
                  rx="10"
                  fill="var(--cream)"
                />
                <rect
                  className="hero2-bar b4"
                  x="116"
                  y="21"
                  width="20"
                  height="60"
                  rx="10"
                  fill="var(--yellow)"
                />
              </g>

              <line
                x1="4"
                y1="66"
                x2="152"
                y2="66"
                stroke="var(--cream)"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.6"
              />

              <path
                className="hero2-growth-line"
                d="M 22 39 Q 84 28 140 9"
                stroke="var(--cream)"
                strokeWidth="3.2"
                strokeLinecap="round"
                pathLength={100}
              />
              <path
                className="hero2-growth-head"
                d="M 129 7 L 140 9 L 133 17"
                stroke="var(--cream)"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                className="hero2-growth-ring"
                cx="140"
                cy="9"
                r="3.2"
                stroke="var(--yellow)"
                strokeWidth="2.4"
              />
            </svg>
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