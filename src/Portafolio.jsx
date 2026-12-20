import { useEffect, useRef, useState } from "react";
import { PERFIL, HABILIDADES, PROYECTOS, waLink } from "./data/data.js";

/* Estilos propios: colores por tema (variables), fuentes y efectos.
   No requieren configurar el modo oscuro de Tailwind. */
const ESTILOS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600&display=swap');

.p-root {
  --bg: #f6f7f9; --ink: #0f172a; --soft: #566074; --line: #e2e5ec;
  --card: #ffffff; --accent: #3b5bdb; --dot: rgba(15,23,42,.16);
  --glow: rgba(59,91,219,.14);
  font-family: 'Inter', system-ui, sans-serif;
  background: var(--bg); color: var(--ink);
  transition: background-color .35s ease, color .35s ease;
}
.p-root[data-tema="oscuro"] {
  --bg: #0b0f17; --ink: #e8ecf4; --soft: #98a2b5; --line: #1e2635;
  --card: #121826; --accent: #8ba0ff; --dot: rgba(232,236,244,.16);
  --glow: rgba(139,160,255,.16);
}
.p-display { font-family: 'Fraunces', Georgia, serif; letter-spacing: -0.02em; }
.p-bg-card { background: var(--card); }
.p-text-soft { color: var(--soft); }
.p-text-accent { color: var(--accent); }
.p-border { border-color: var(--line); }
.p-bg-accent { background: var(--accent); }
.p-dot { background: var(--line); }

/* Fondo: puntos + foco de luz que sigue al cursor */
.p-grid {
  position: fixed; inset: 0; z-index: 0; pointer-events: none;
  background-image: radial-gradient(var(--dot) 1px, transparent 1px);
  background-size: 26px 26px;
  -webkit-mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, #000 20%, transparent 75%);
  mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, #000 20%, transparent 75%);
}
.p-spot {
  position: fixed; inset: 0; z-index: 0; pointer-events: none;
  background: radial-gradient(520px circle at var(--mx, 50%) var(--my, 20%), var(--glow), transparent 65%);
}

/* Menú: subrayado que crece desde la izquierda */
.p-nav a { position: relative; padding: 4px 0; color: var(--soft); transition: color .25s ease; }
.p-nav a::after {
  content: ""; position: absolute; left: 0; bottom: -2px; height: 2px; width: 100%;
  background: var(--accent); transform: scaleX(0); transform-origin: left;
  transition: transform .3s ease;
}
.p-nav a:hover, .p-nav a:focus-visible { color: var(--ink); }
.p-nav a:hover::after, .p-nav a:focus-visible::after { transform: scaleX(1); }

/* Botones y enlaces de contacto */
.p-lift { transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease, background-color .25s ease; }
.p-lift:hover { transform: translateY(-2px); }
.p-outline { border: 1px solid var(--line); background: var(--card); }
.p-outline:hover { border-color: var(--accent); box-shadow: 0 6px 18px -8px var(--accent); }

/* Slider: la maqueta se inclina al pasar el mouse */
.p-mock { transition: transform .6s cubic-bezier(.2,.7,.2,1); }
.p-slide:hover .p-mock { transform: perspective(900px) rotateY(-7deg) rotateX(4deg) translateY(-4px); }
.p-slide-in { transition: opacity .6s ease, transform .6s ease; }

@media (prefers-reduced-motion: reduce) {
  .p-root *, .p-root *::before, .p-root *::after { transition: none !important; }
  .p-slide:hover .p-mock { transform: none; }
  html { scroll-behavior: auto; }
}
html { scroll-behavior: smooth; }
`;

const IconoWhatsApp = ({ className = "h-5 w-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

const IconoGitHub = ({ className = "h-5 w-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const IconoLinkedIn = ({ className = "h-5 w-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const trazo = {
  viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2,
  strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true,
};

const IconoCorreo = ({ className = "h-5 w-5" }) => (
  <svg {...trazo} className={className}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

const IconoSol = ({ className = "h-5 w-5" }) => (
  <svg {...trazo} className={className}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

const IconoLuna = ({ className = "h-5 w-5" }) => (
  <svg {...trazo} className={className}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
  </svg>
);

const Flecha = ({ izquierda = false }) => (
  <svg {...trazo} className="h-5 w-5">
    <path d={izquierda ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
  </svg>
);

function SliderProyectos() {
  const [i, setI] = useState(0);
  const [inicioX, setInicioX] = useState(null);
  const total = PROYECTOS.length;
  const ir = (n) => setI((n + total) % total);

  const alSoltar = (e) => {
    if (inicioX === null) return;
    const dx = e.changedTouches[0].clientX - inicioX;
    if (Math.abs(dx) > 50) ir(dx < 0 ? i + 1 : i - 1);
    setInicioX(null);
  };

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label="Proyectos"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") ir(i + 1);
        if (e.key === "ArrowLeft") ir(i - 1);
      }}
      className="rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-4"
    >
      <div
        className="p-bg-card p-border overflow-hidden rounded-2xl border"
        onTouchStart={(e) => setInicioX(e.touches[0].clientX)}
        onTouchEnd={alSoltar}
      >
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${i * 100}%)` }}
        >
          {PROYECTOS.map((p, n) => {
            const activo = n === i;
            const t = activo ? 0 : -1;
            return (
              <article
                key={p.titulo}
                aria-hidden={!activo}
                className="p-slide grid min-w-full md:grid-cols-2"
              >
                <div className={`${p.color} flex min-h-60 items-center justify-center overflow-hidden p-2`}>
                  <div className="relative h-[380px] w-full overflow-hidden rounded-xl bg-white shadow-xl">
                    <iframe
                      key={`${i}-${p.url}`}
                      src={p.url}
                      title={p.titulo}
                      loading="eager"
                      className="absolute left-0 top-0 border-0"
                      style={{
                        width: "1440px",
                        height: "1100px",
                        transform: "scale(0.38)",
                        transformOrigin: "top left",
                      }}
                    />
                  </div>
                  {/* <div
                    className="p-mock p-bg-card w-full max-w-xs rounded-lg shadow-xl"
                  >

                    <div className="p-border flex gap-1.5 border-b px-3 py-2">
                      <span className="p-dot h-2.5 w-2.5 rounded-full" />
                      <span className="p-dot h-2.5 w-2.5 rounded-full" />
                      <span className="p-dot h-2.5 w-2.5 rounded-full" />
                    </div>
                    <div className="space-y-2 p-4">
                      <div className="p-dot h-3 w-2/3 rounded" />
                      <div className="p-dot h-3 w-full rounded opacity-60" />
                      <div className="p-dot h-3 w-5/6 rounded opacity-60" />
                      <p className="p-display pt-2 text-sm font-semibold">{p.titulo}</p>
                    </div>
                  </div> */}
                </div>
                <div
                  className="p-slide-in flex flex-col justify-center gap-4 p-6 md:p-10"
                  style={{
                    opacity: activo ? 1 : 0,
                    transform: activo ? "translateY(0)" : "translateY(14px)",
                  }}
                >
                  <h3 className="p-display text-2xl font-bold">{p.titulo}</h3>
                  <p className="p-text-soft leading-relaxed">{p.descripcion}</p>
                  <ul className="flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <li key={s} className="p-border rounded-full border px-3 py-1 text-sm">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-5 pt-2 text-sm font-semibold">
                    <a href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={t} className="p-text-accent underline-offset-4 hover:underline">
                      Visitar
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-2">
          {PROYECTOS.map((p, n) => (
            <button
              key={p.titulo}
              onClick={() => ir(n)}
              aria-label={`Ir al proyecto ${n + 1}: ${p.titulo}`}
              aria-current={n === i}
              className={`h-2.5 rounded-full transition-all duration-500 ${n === i ? "p-bg-accent w-8" : "p-dot w-2.5 hover:opacity-70"
                }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={() => ir(i - 1)} aria-label="Proyecto anterior"
            className="p-outline p-lift rounded-full p-2">
            <Flecha izquierda />
          </button>
          <button onClick={() => ir(i + 1)} aria-label="Proyecto siguiente"
            className="p-outline p-lift rounded-full p-2">
            <Flecha />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Portafolio() {
  const raiz = useRef(null);
  const [tema, setTema] = useState(() => {
    try {
      const guardado = localStorage.getItem("tema-portafolio");
      if (guardado === "claro" || guardado === "oscuro") return guardado;
    } catch (e) { }
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro";
  });

  useEffect(() => {
    try { localStorage.setItem("tema-portafolio", tema); } catch (e) { }
  }, [tema]);

  const moverLuz = (e) => {
    const el = raiz.current;
    if (!el) return;
    el.style.setProperty("--mx", `${e.clientX}px`);
    el.style.setProperty("--my", `${e.clientY}px`);
  };

  const oscuro = tema === "oscuro";
  const enlaces = [
    { href: "#sobre-mi", texto: "Sobre mí" },
    { href: "#proyectos", texto: "Proyectos" },
    { href: "#contacto", texto: "Contacto" },
  ];

  return (
    <div ref={raiz} data-tema={tema} onMouseMove={moverLuz} className="p-root relative min-h-screen">
      <style>{ESTILOS}</style>
      <div className="p-grid" aria-hidden="true" />
      <div className="p-spot" aria-hidden="true" />

      <div className="relative z-10">
        {/* Navegación */}
        <header className="p-border sticky top-0 z-20 border-b backdrop-blur-md"
          style={{ background: "color-mix(in srgb, var(--bg) 82%, transparent)" }}>
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
            <a href="#inicio" className="p-display text-lg font-bold">{PERFIL.nombre}</a>
            <div className="flex items-center gap-6">
              <ul className="p-nav flex gap-6 text-sm font-medium">
                {enlaces.map((l) => (
                  <li key={l.href}><a href={l.href}>{l.texto}</a></li>
                ))}
              </ul>
              <button
                onClick={() => setTema(oscuro ? "claro" : "oscuro")}
                aria-label={oscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
                aria-pressed={oscuro}
                className="p-outline p-lift rounded-full p-2"
              >
                {oscuro ? <IconoSol /> : <IconoLuna />}
              </button>
            </div>
          </nav>
        </header>

        <main className="mx-auto max-w-5xl px-5">
          {/* Inicio */}
          <section id="inicio" className="py-20 md:py-28">
            <p className="p-text-soft mb-4 text-sm font-medium">{PERFIL.rol}</p>
            <h1 className="p-display max-w-3xl text-4xl font-semibold leading-[1.1] md:text-6xl">
              Hola, soy {PERFIL.nombre}. Creo sitios web que funcionan.
            </h1>
            <p className="p-text-soft mt-6 max-w-xl text-lg leading-relaxed">{PERFIL.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={waLink} target="_blank" rel="noopener noreferrer"
                className="p-lift inline-flex items-center gap-2 rounded-full bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700">
                <IconoWhatsApp /> Escríbeme por WhatsApp
              </a>
              <a href="#proyectos" className="p-outline p-lift inline-flex items-center rounded-full px-6 py-3 font-semibold">
                Ver proyectos
              </a>
            </div>
          </section>

          {/* Sobre mí */}
          <section id="sobre-mi" className="p-border scroll-mt-20 border-t py-16">
            <h2 className="p-display text-3xl font-semibold">Sobre mí</h2>
            <div className="mt-6 grid gap-10 md:grid-cols-2">
              <p className="p-text-soft max-w-prose leading-relaxed">{PERFIL.sobreMi}</p>
              <div>
                <h3 className="p-display mb-3 text-lg font-semibold">Tecnologías</h3>
                <ul className="flex flex-wrap gap-2">
                  {HABILIDADES.map((h) => (
                    <li key={h} className="p-outline p-lift rounded-full px-4 py-1.5 text-sm">{h}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Proyectos */}
          <section id="proyectos" className="p-border scroll-mt-20 border-t py-16">
            <h2 className="p-display mb-8 text-3xl font-semibold">Proyectos</h2>
            <SliderProyectos />
          </section>

          {/* Contacto */}
          <section id="contacto" className="p-border scroll-mt-20 border-t py-16">
            <h2 className="p-display text-3xl font-semibold">Hablemos de tu proyecto</h2>
            <p className="p-text-soft mt-4 max-w-xl leading-relaxed">
              Cuéntame qué necesitas y te respondo con una propuesta. El contacto más rápido es por WhatsApp.
            </p>
            <ul className="mt-8 flex flex-wrap gap-3">
              <li>
                <a href={waLink} target="_blank" rel="noopener noreferrer"
                  className="p-lift inline-flex items-center gap-2 rounded-full bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700">
                  <IconoWhatsApp /> WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${PERFIL.email}`} className="p-outline p-lift inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold">
                  <IconoCorreo /> Correo
                </a>
              </li>
              <li>
                <a href={PERFIL.github} target="_blank" rel="noopener noreferrer"
                  className="p-outline p-lift inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold">
                  <IconoGitHub /> GitHub
                </a>
              </li>
              <li>
                <a href={PERFIL.linkedin} target="_blank" rel="noopener noreferrer"
                  className="p-outline p-lift inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold">
                  <IconoLinkedIn /> LinkedIn
                </a>
              </li>
            </ul>
          </section>
        </main>

        <footer className="p-border p-text-soft border-t py-8 text-center text-sm">
          © {new Date().getFullYear()} {PERFIL.nombre}
        </footer>
      </div>

      {/* Botón flotante de WhatsApp */}
      <a href={waLink} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp"
        className="p-lift fixed bottom-5 right-5 z-30 rounded-full bg-green-600 p-4 text-white shadow-lg hover:bg-green-700">
        <IconoWhatsApp className="h-7 w-7" />
      </a>
    </div>
  );
}
