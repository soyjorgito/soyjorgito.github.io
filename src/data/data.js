import { useEffect, useRef, useState } from "react";

export const PERFIL = {
  nombre: "Jorge Hernández",
  rol: "Desarrollador web full stack",
intro: "Soy desarrollador web con formación en diseño y desarrollo de aplicaciones web y móviles. Me especializo en la creación de soluciones digitales utilizando tecnologías como JavaScript, React, Node.js, PHP y MySQL.\n\nMe interesa la innovación tecnológica, la inteligencia artificial y el desarrollo de herramientas que permitan resolver problemas reales y mejorar procesos.\n\nMe gusta aprender, explorar nuevas tecnologías y transformar ideas en proyectos funcionales, combinando creatividad, lógica y desarrollo de software.",
  sobreMi:
    "Soy programador y me gusta resolver problemas reales de negocios pequeños y medianos: desde una página que genere clientes hasta un sistema interno que ahorre horas de trabajo.",
  whatsapp: "+50488551413", // código de país + número, sin + ni espacios
  mensaje: "Hola, vi tu portafolio y me gustaría hablar de un proyecto.",
  email: "jorgehernande_z@hotmail.com",
  github: "https://github.com/soyjorgito",
//   linkedin: "https://linkedin.com/in/tuusuario",
};

export const HABILIDADES = [
  "React", "JavaScript", "PHP", "Tailwind CSS",
  "Node.js", "PostgreSQL", "Git", "APIs REST",
];



export const PROYECTOS = [
  {
    titulo: "NDBRestoration",
    descripcion:
      "Lading Page, muestra servicios y envia correos, con formulario de contacto y galería de imágenes. Redes sociales y QR",
    stack: ["React", "Node.js", "CSS"],
    color: "bg-sky-600",
    url: "https://ndbrestoration.com/",
  },
  {
    titulo: "Sistema Clinica Dental",
    descripcion:
      "Página web donde se muestra servicios, sistema apartado de citas",
    stack: ["React", , "Node.js", "CSS"],
    color: "bg-sky-600",
    url: "https://soyjorgito.github.io/clinica_dental/",
  },
];

/*________________________________________________*/

export const ESTILOS = `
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



/* ─────────────────────────────────────────── */

export const waLink = `https://wa.me/${PERFIL.whatsapp}?text=${encodeURIComponent(PERFIL.mensaje)}`;


