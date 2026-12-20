export const PERFIL = {
  nombre: "Jorge",
  rol: "Desarrollador web full stack",
  intro:
    "Construyo sitios y aplicaciones web rápidas, claras y fáciles de mantener. Trabajo con React, Node y bases de datos.",
  sobreMi:
    "Soy programador y me gusta resolver problemas reales de negocios pequeños y medianos: desde una página que genere clientes hasta un sistema interno que ahorre horas de trabajo.",
  whatsapp: "+50488551413", // código de país + número, sin + ni espacios
  mensaje: "Hola, vi tu portafolio y me gustaría hablar de un proyecto.",
  email: "jorgehernande_z@hotmail.com",
  github: "https://github.com/soyjorgito",
  linkedin: "https://linkedin.com/in/tuusuario",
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
    url: "https://soyjorgito.github.io/cm_dental_care/",
  },
];
/* ─────────────────────────────────────────── */

export const waLink = `https://wa.me/${PERFIL.whatsapp}?text=${encodeURIComponent(PERFIL.mensaje)}`;