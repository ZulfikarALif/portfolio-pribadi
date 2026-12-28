import { useState } from "react";
import Loader from "./Loader";
import "./App.css";
import "./theme.css";
import Hero from "./Hero";
import SectionWipe from "./SectionWipe";

const skills = [
  [
    "⌘",
    "Web Development",
    "Membangun antarmuka website yang modern, responsif, dan mudah digunakan.",
    ["React", "TypeScript", "HTML & CSS"],
  ],
  [
    "{}",
    "Programming & AI",
    "Mengembangkan logika aplikasi dan menerapkan machine learning untuk klasifikasi data.",
    ["Python", "Naive Bayes", "Flask"],
  ],
  [
    "▤",
    "Data Management",
    "Mengelola data secara terstruktur untuk membantu proses pencatatan dan pelaporan.",
    ["Microsoft Excel", "Data Processing"],
  ],
  [
    "◎",
    "Administration",
    "Mendukung pekerjaan administrasi, dokumentasi, pengarsipan, dan pengelolaan berkas.",
    ["Documentation", "Filing", "Organization"],
  ],
  [
    "↗",
    "Communication",
    "Berkoordinasi dalam tim, menyampaikan informasi, dan mendukung pelaksanaan kegiatan.",
    ["Teamwork", "Communication"],
  ],
  [
    "✳",
    "Continuous Learning",
    "Terbuka terhadap teknologi baru, evaluasi, dan pengembangan kemampuan secara berkelanjutan.",
    ["Problem Solving", "Adaptability"],
  ],
] as const;

const certificates = [
  [
    "Google Analytics Certification",
    "Google Skillshop",
    "/images/google-analytics.png",
  ],
  [
    "Sertifikasi Iklan Shopping yang Didukung AI",
    "Google Skillshop",
    "/images/google-shopping-ai.png",
  ],
  [
    "AI Visibility Toolkit Crash Course",
    "Semrush Academy",
    "/images/semrush-ai-visibility.png",
  ],
  [
    "Pertukaran Mahasiswa Merdeka — Angkatan 3",
    "Program PMM",
    "/images/serti pmm.png",
  ],
];

const photos = [
  [
    "activity-photo-main",
    "/pmm.png",
    "Student exchange",
    "Explore New Perspectives.",
  ],
  [
    "activity-photo-leader",
    "/kontribusi.jpeg",
    "Leadership",
    "Leading with Purpose.",
  ],
  [
    "activity-photo-group",
    "/kontribusi 1.jpeg",
    "Social contribution",
    "Growing Together.",
  ],
];

const Tags = ({
  items,
  className = "project-tags",
}: {
  items: readonly string[];
  className?: string;
}) => (
  <div className={className}>
    {items.map((item) => (
      <span key={item}>{item}</span>
    ))}
  </div>
);

function App() {
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className={`app${ready ? " ready" : ""}`}>
      <Loader onDone={() => setReady(true)} />
      <SectionWipe />
      <Hero />

      <section className="profile" id="profile">
        <div className="profile-content">
          <h2>
            Hello, I'm
            <br />
            <span>Zulfikar Alip Takasihaeng</span>
          </h2>
          <p className="profile-intro">
            Informatics Engineering yang tertarik pada pengembangan web, machine
            learning, dan pengolahan data.
          </p>
          <p>
            Saya senang mengeksplorasi teknologi, mempelajari hal baru, dan
            mengembangkan solusi digital yang fungsional. Saya juga memiliki
            ketertarikan pada administrasi serta pengelolaan informasi yang
            terstruktur.
          </p>
          <div className="profile-info">
            <div>
              <span>Education</span>
              <strong>S1 Teknik Informatika</strong>
              <small>Universitas Tadulako</small>
            </div>
            <div>
              <span>Interests</span>
              <strong>Web Development · Data</strong>
              <small>Technology · Administration</small>
            </div>
          </div>
        </div>
        <div className="profile-image">
          <img src="/aliff.JPG" alt="Foto profil Zulfikar Alip Takasihaeng" />
          <div className="profile-image-label">
            <span className="status-dot"></span>
            Informatics Engineering
          </div>
        </div>
      </section>

      <section className="skills" id="skills">
        <div className="skills-heading">
          <h2>
            What I <span>Can Do</span>
          </h2>
          <p>
            Kombinasi kemampuan teknis dan keterampilan kerja untuk membangun
            solusi yang efektif dan terorganisir.
          </p>
        </div>
        <div className="skills-grid">
          {skills.map(([icon, title, text, tags]) => (
            <article className="skill-card" key={title}>
              <div className="skill-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{text}</p>
              <Tags className="skill-tags" items={tags} />
            </article>
          ))}
        </div>
      </section>

      <section className="projects" id="projects">
        <div className="projects-heading">
          <h2>Proyek Pilihan</h2>
          <p>
            Dua proyek yang merepresentasikan pengalaman saya dalam pengembangan
            web dan penerapan machine learning.
          </p>
        </div>
        <div className="projects-grid">
          <article className="project-card">
            <div className="project-preview preview-ml">
              <div className="ml-window">
                <div className="ml-topbar">
                  <span>URL CLASSIFIER</span>
                  <span>● MODEL ACTIVE</span>
                </div>
                <div className="ml-content">
                  <small>CONTENT CLASSIFICATION</small>
                  <h4>Analyze a website.</h4>
                  <p>Sistem klasifikasi konten situs berbasis Naive Bayes.</p>
                  <div className="ml-input">
                    <span>https://example.com</span>
                    <b>↗</b>
                  </div>
                  <div className="ml-result">
                    <div>
                      <small>MODEL ACCURACY</small>
                      <strong>93,63%</strong>
                    </div>
                    <span>NAIVE BAYES</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="project-details">
              <span className="project-category">Machine Learning</span>
              <h3>Klasifikasi Tautan Berbahaya</h3>
              <p>
                Implementasi metode Multinomial Naive Bayes pada layanan URL
                shortener berbasis website untuk mengklasifikasikan konten situs
                ke kategori aman, judi online, dan pornografi.
              </p>
              <div className="project-result">
                <strong>93,63%</strong>
                <span>Akurasi pengujian model</span>
              </div>
              <Tags items={["Python", "Flask", "TF-IDF", "Naive Bayes"]} />
            </div>
          </article>

          <article className="project-card">
            <div className="project-preview project-photo">
              <img
                src="/project%20template%201.png"
                alt="Dokumentasi Sistem Manajemen Proyek CodeIgniter 3"
              />
            </div>
            <div className="project-details">
              <span className="project-category">Web Development</span>
              <h3>Sistem Manajemen Proyek</h3>
              <p>
                Aplikasi berbasis CodeIgniter 3 yang dikembangkan untuk membantu
                pengelolaan dan pengarsipan dokumen proyek di BWS Sulawesi III
                Palu.
              </p>
              <Tags
                items={["CodeIgniter 3", "PHP", "MySQL", "Document Management"]}
              />
            </div>
          </article>
        </div>
      </section>

      <section className="certificates" id="certificates">
        <div className="certificates-heading">
          <div className="certificates-title-row">
            <div>
              <h2>Certificates</h2>
              <p>
                Sertifikasi dan pencapaian yang menjadi bagian dari perjalanan
                belajar dan pengembangan kompetensi saya.
              </p>
            </div>
          </div>
        </div>
        <div className="certificates-grid">
          {certificates.map(([name, issuer, image]) => (
            <article className="certificate-card" key={name}>
              <a
                className="certificate-image-link"
                href={image}
                target="_blank"
                rel="noreferrer"
                aria-label={`Lihat sertifikat ${name}`}
              >
                <img
                  className="certificate-image"
                  src={image}
                  alt={`Sertifikat ${name}`}
                  loading="lazy"
                />
                <span className="certificate-view">Lihat Sertifikat ↗</span>
              </a>
              <div className="certificate-info">
                <h3>{name}</h3>
                <p>{issuer}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="experience" id="experience">
        <div className="experience-heading">
          <h2>
            Beyond the <span>Classroom</span>
          </h2>
          <p>
            Pengalaman, kolaborasi, dan kontribusi sosial yang membentuk
            perjalanan saya.
          </p>
        </div>
        <article className="experience-card">
          <div className="experience-story">
            <p className="experience-label">Student exchange, 2023</p>
            <h3>Pertukaran Mahasiswa Merdeka</h3>
            <p className="experience-location">Jawa Barat, Indonesia</p>
            <p className="experience-description">
              Menjadi bagian dari program Pertukaran Mahasiswa Merdeka Angkatan
              3, memperluas wawasan melalui interaksi lintas budaya, kolaborasi,
              dan pengalaman belajar di lingkungan baru.
            </p>
            <div className="experience-divider"></div>
            <p className="experience-label">Social contribution</p>
            <h4>Ketua Kontribusi Sosial</h4>
            <p className="experience-description">
              Memimpin kegiatan penanaman pohon di Desa Pasir Biru, Rancakalong,
              Sumedang sebagai bentuk kontribusi sosial bersama peserta
              kegiatan.
            </p>
            <Tags items={["Leadership", "Collaboration", "Social Impact"]} />
          </div>
          <div className="experience-gallery">
            {photos.map(([style, src, label, title]) => (
              <figure className={`activity-photo ${style}`} key={src}>
                <img src={src} alt={`Dokumentasi ${label}`} />
                <figcaption>
                  <span>{label}</span>
                  <strong>{title}</strong>
                </figcaption>
              </figure>
            ))}
          </div>
        </article>
      </section>

      <footer className="contact" id="contact">
        <h2>
          Open To New
          <br />
          <span>opportunities.</span>
        </h2>
        <div className="contact-buttons">
          <a
            className="contact-button primary"
            href="mailto:alipzulfikar05@gmail.com"
          >
            ✉ Hubungi Saya
          </a>
          <a
            className="contact-button secondary"
            href="https://instagram.com/aaliiippp_"
            target="_blank"
            rel="noreferrer"
          >
            Instagram ↗
          </a>
        </div>
      </footer>

      <nav
        className={`bottom-nav${menuOpen ? " is-open" : ""}`}
        aria-label="Navigasi utama"
      >
        <div
          className="mob-backdrop"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />

        <div
          className="mob-sheet"
          id="mobile-menu-sheet"
          aria-hidden={!menuOpen}
        >
          {[
            [
              "#home",
              "Beranda",
              "M4 11l8-7 8 7M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9",
            ],
            [
              "#profile",
              "Profil",
              "M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M5.5 20a6.5 6.5 0 0 1 13 0",
            ],
            [
              "#skills",
              "Keahlian",
              "M12 4l2.2 5.8L20 12l-5.8 2.2L12 20l-2.2-5.8L4 12l5.8-2.2z",
            ],
            [
              "#projects",
              "Proyek",
              "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
            ],
            [
              "#certificates",
              "Sertifikat",
              "M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10M9 13l-1 7 4-2 4 2-1-7",
            ],
            [
              "#experience",
              "Pengalaman",
              "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z",
            ],
            [
              "#contact",
              "Kontak",
              "M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM3 8l9 6 9-6",
            ],
          ].map(([href, label, path]) => (
            <a
              href={href}
              className="bottom-nav-item"
              key={href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={(e) => {
                e.currentTarget.blur();
                setMenuOpen(false);
              }}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={path} />
              </svg>
              <span>{label}</span>
            </a>
          ))}
        </div>

        <button
          type="button"
          className="mob-fab"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu-sheet"
          aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
          <span>{menuOpen ? "Tutup" : "Menu"}</span>
        </button>
      </nav>
    </main>
  );
}

export default App;
