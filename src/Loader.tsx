import { useEffect, useRef, useState, type CSSProperties } from "react";

type LoaderProps = {
  onDone: () => void;
  duration?: number; // lama pengisian dalam ms
};

function getStatus(progress: number) {
  if (progress < 35) return "Menyiapkan tampilan";
  if (progress < 72) return "Memuat karya & proyek";
  if (progress < 100) return "Merapikan detail";
  return "Siap dibuka";
}

export default function Loader({ onDone, duration = 2200 }: LoaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const onDoneRef = useRef(onDone);
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  // Hitung progres halus lewat CSS variable (--p), kunci scroll selama loading
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const total = reduce ? 260 : duration;
    const hold = reduce ? 60 : 260; // jeda sebentar di 100%
    const start = performance.now();
    let raf = 0;
    let holdTimer = 0;
    let lastInt = -1;

    const tick = (now: number) => {
      const t = Math.min((now - start) / total, 1);
      // easeInOutCubic: pelan di awal, cepat di tengah, halus di akhir
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const pct = eased * 100;

      rootRef.current?.style.setProperty("--p", pct.toFixed(2));

      const rounded = Math.round(pct);
      if (rounded !== lastInt) {
        lastInt = rounded;
        setProgress(rounded);
      }

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        holdTimer = window.setTimeout(() => setLeaving(true), hold);
      }
    };

    document.body.style.overflow = "hidden";
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(holdTimer);
      document.body.style.overflow = "";
    };
  }, [duration]);

  // Setelah jeda di 100%: buka scroll, mulai tirai, lalu lepas dari DOM
  useEffect(() => {
    if (!leaving) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    document.body.style.overflow = "";
    onDoneRef.current();
    const timer = window.setTimeout(
      () => setGone(true),
      reduce ? 260 : 1250
    );
    return () => window.clearTimeout(timer);
  }, [leaving]);

  if (gone) return null;

  const sweeping = progress > 1 && progress < 99;

  return (
    <div
      ref={rootRef}
      className={`loader2${leaving ? " loader2-exit" : ""}`}
      data-done={progress === 100 ? "true" : undefined}
      style={{ "--p": 0 } as CSSProperties}
      role="status"
      aria-live="polite"
      aria-label="Memuat halaman"
    >
      {/* 5 panel tirai yang membelah ke atas & bawah saat keluar */}
      <div className="loader2-panels" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((index) => (
          <div className="loader2-panel" key={index} />
        ))}
      </div>

      <div className="loader2-content">
        <div className="loader2-top">
         <span className="loader2-status">
            <svg
              className="loader2-ring"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <circle className="loader2-ring-track" cx="10" cy="10" r="7.5" />
              <circle
                className="loader2-ring-fill"
                cx="10"
                cy="10"
                r="7.5"
                pathLength={100}
                transform="rotate(-90 10 10)"
              />
              <path
                className="loader2-ring-check"
                d="M6.4 10.3l2.4 2.4 4.8-5"
                pathLength={100}
              />
            </svg>
            {getStatus(progress)}
          </span>
        </div>

        {/* Teks raksasa outlined yang terisi tinta kuning + garis sapuan oranye */}
        <div className="loader2-center" aria-hidden="true">
          <div className="loader2-word">
            <span className="loader2-word-outline">PORTFOLIO</span>
            <span className="loader2-word-fill">PORTFOLIO</span>
            <span
              className="loader2-squeegee"
              style={{ opacity: sweeping ? 1 : 0 }}
            />
          </div>
        </div>

        <div className="loader2-bottom">
          <div className="loader2-track" aria-hidden="true">
            <span className="loader2-track-fill" />
            <span className="loader2-pill">
              {String(progress).padStart(2, "0")}%
            </span>
          </div>

          <span className="loader2-name">Zulfikar Alip Takasihaeng</span>
        </div>
      </div>
    </div>
  );
}