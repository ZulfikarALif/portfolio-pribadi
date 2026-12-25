import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type WipeTone = "green" | "orange";
type WipePhase = "init" | "cover" | "reveal";

type WipeState = {
  label: string;
  number: string;
  tone: WipeTone;
  phase: WipePhase;
};

type SectionMeta = {
  label: string;
  number: string;
  tone: WipeTone;
};

const SECTION_ORDER = [
  "home",
  "profile",
  "skills",
  "projects",
  "certificates",
  "experience",
  "contact",
] as const;

const SECTION_META: Record<string, SectionMeta> = {
  home: { label: "BERANDA", number: "00", tone: "green" },
  profile: { label: "PROFIL", number: "01", tone: "green" },
  skills: { label: "KEAHLIAN", number: "02", tone: "orange" },
  projects: { label: "PROYEK", number: "03", tone: "green" },
  certificates: { label: "SERTIFIKAT", number: "04", tone: "green" },
  experience: { label: "PENGALAMAN", number: "05", tone: "green" },
  contact: { label: "KONTAK", number: "06", tone: "orange" },
};

function instantJump(targetY: number) {
  const root = document.documentElement;
  root.style.scrollBehavior = "auto";
  void root.offsetHeight; // paksa browser terapkan scroll-behavior: auto dulu
  window.scrollTo({ top: targetY, left: 0, behavior: "instant" });
  root.scrollTop = targetY;
  document.body.scrollTop = targetY;
}

export default function SectionWipe() {
  const [wipe, setWipe] = useState<WipeState | null>(null);
  const busyRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const rafsRef = useRef<number[]>([]);
  const arriveTimerRef = useRef<number>(0);

  // Scroll spy: tandai otomatis link navigasi yang sesuai posisi layar
  useEffect(() => {
    let ticking = false;

    const updateActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.34;
      let activeId = "home";

      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (marker >= top) activeId = id;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) activeId = "contact";

      const navLinks = document.querySelectorAll<HTMLAnchorElement>(
        '.nav-links a[href^="#"], .bottom-nav a[href^="#"]'
      );
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${activeId}`;
        link.classList.toggle("is-active", isCurrent);
        if (isCurrent) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });

      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Tangkap semua klik link anchor (#profile, #projects, #certificates, dll.)
  useEffect(() => {
    const clearTimers = () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
      rafsRef.current.forEach((id) => window.cancelAnimationFrame(id));
      rafsRef.current = [];
    };

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || link.target === "_blank") return;

      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      const id = href.slice(1);
      const section = document.getElementById(id);
      if (!section) return;

      event.preventDefault();
      if (busyRef.current) return;

      const targetY =
        id === "home"
          ? 0
          : Math.max(0, section.getBoundingClientRect().top + window.scrollY);

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      // Lewati animasi jika sudah tepat di atas seksi tersebut atau prefers-reduced-motion aktif
      if (reduceMotion || Math.abs(window.scrollY - targetY) < 20) {
        instantJump(targetY);
        document.documentElement.style.scrollBehavior = "";
        window.history.replaceState(null, "", `#${id}`);
        return;
      }

      const meta: SectionMeta = SECTION_META[id] ?? {
        label: id.toUpperCase(),
        number: "→",
        tone: "green",
      };

      busyRef.current = true;
      clearTimers();
      document.documentElement.style.scrollBehavior = "auto";
      document.body.style.overflow = "hidden";
      setWipe({ ...meta, phase: "init" });

      const r1 = window.requestAnimationFrame(() => {
        const r2 = window.requestAnimationFrame(() => {
          setWipe((prev) => (prev ? { ...prev, phase: "cover" } : null));

          // Panel ke-3 selesai menutup di 440ms (delay 80ms + durasi 360ms) -> lompat di 500ms
          const tJump = window.setTimeout(() => {
            instantJump(targetY);
            window.history.replaceState(null, "", `#${id}`);

            document
              .querySelectorAll(".section-arrived")
              .forEach((el) => el.classList.remove("section-arrived"));
            section.classList.add("section-arrived");
            window.clearTimeout(arriveTimerRef.current);
            arriveTimerRef.current = window.setTimeout(() => {
              section.classList.remove("section-arrived");
            }, 850);
          }, 500);

          // Beri jeda 150ms supaya posisi atas selesai tergambar di balik tirai sebelum dibuka
          const tReveal = window.setTimeout(() => {
            document.body.style.overflow = "";
            setWipe((prev) => (prev ? { ...prev, phase: "reveal" } : null));
          }, 650);

          // Lepas tirai & kembalikan scrollBehavior setelah animasi keluar selesai
          const tDone = window.setTimeout(() => {
            document.documentElement.style.scrollBehavior = "";
            setWipe(null);
            busyRef.current = false;
          }, 1160);

          timersRef.current.push(tJump, tReveal, tDone);
        });
        rafsRef.current.push(r2);
      });
      rafsRef.current.push(r1);
    };

    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      clearTimers();
      window.clearTimeout(arriveTimerRef.current);
      document.documentElement.style.scrollBehavior = "";
      document.body.style.overflow = "";
      busyRef.current = false;
    };
  }, []);

  if (!wipe) return null;

  return createPortal(
    <div
      className={`wipe-overlay wipe-${wipe.tone} is-${wipe.phase}`}
      aria-hidden="true"
    >
      <div className="wipe-panels">
        <div className="wipe-panel" />
        <div className="wipe-panel" />
        <div className="wipe-panel" />
      </div>
      <div className="wipe-title">
        <span className="wipe-num">{wipe.number}</span>
        <strong>{wipe.label}</strong>
      </div>
    </div>,
    document.body
  );
}