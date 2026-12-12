import type { Metadata } from "next";
import type { ReactNode } from "react";
import LandscapeFilm from "./landscape-film";

export const metadata: Metadata = {
  title: "Composición Escénica",
  description:
    "Galería filmográfica de obras de Composición Escénica creadas desde el método Paisajes.",
};

const projects = [
  {
    id: "androgynxs",
    title: "Andróginxs",
    video:
      "https://player.vimeo.com/video/1252765347?autopause=0&player_id=0&app_id=58479",
    description:
      "Exploración de movimiento que visita lo interno, lo silenciado de dos cuerpos. Desde la cueva, se permiten observar y desplegar su capacidad sensoperceptiva para transformar lo que internamente se mueve en una danza compartida: una criatura que, al recorrerse, se descubre y desata nudos. En ese recorrido, dos cuerpos entrelazados encuentran complemento y construyen un lenguaje común —el tango— desde la esencia bestial, mamífera y humana del cuerpo en movimiento.",
    additionalDescription: [
      "Exploración de danza tango: dos cuerpos que, en su lenguaje singular, se entrelazan, se espejan y se contraponen. Habitan la dureza y la blandura, no como opuestos, sino como una intensidad que fluctúa o navega gradualmente de un lado al otro.",
      "Dos cuerpos que se despojan de etiquetas para conformar un organismo maleable, envolvente, enraizado... A medida que esta criatura aprende a desenvolverse, despliega expresiones cada vez más cercanas a la estética del tango.",
    ],
    credits: (
      <>
        Idea y dirección:{" "}
        <a href="https://www.instagram.com/Atto_Numpaque/" target="_blank" rel="noreferrer">
          @Atto_Numpaque
        </a>
        <br />
        Intérpretes: Luz Lucero{" "}
        <a href="https://www.instagram.com/maluzlucero/" target="_blank" rel="noreferrer">
          @maluzlucero
        </a>{" "}
        y Eva Flaxa{" "}
        <a href="https://www.instagram.com/evamarie.tango/" target="_blank" rel="noreferrer">
          @evamarie.tango
        </a>
        <br />
        Agradecimiento especial a{" "}
        <a href="https://www.instagram.com/estudiodinzel.arg/" target="_blank" rel="noreferrer">
          @estudiodinzel.arg
        </a>{" "}
        y a{" "}
        <a href="https://www.instagram.com/casa.libertango/" target="_blank" rel="noreferrer">
          @casa.libertango
        </a>
        , por permitirnos habitar sus espacios en esta propuesta de exploración.
        <br />
        Marzo 2026
      </>
    ),
  },
  {
    id: "lianas",
    title: "Lianas",
    video: null,
    description:
      "Composición coreográfica donde la música determina la línea de exploración. Un cuerpo permeable dialoga con los estímulos que genuinamente le genera la música y establece tres momentos: el surgimiento de lianas en movimiento; su metamorfosis en una criatura que susurra encanto, en tono de aire; y la entrada en un estado de múltiples voces al unísono, que gritan, tironean y lo hacen sentir un títere, movido sin opción. Quizás se trate de la antropización de las fibras en estado natural, tocadas por la sobrestimulación.",
  },
  {
    id: "trazos-de-tango",
    title: "Trazos de Tango",
    subtitle: "Cuadro 1 · 7 minutos",
    video: null,
    description:
      "Cuadro 1 de una obra escénica de cuatro cuadros, presentada en el Complejo Belgrano.",
    credits:
      "Coreografía: Atto Numpaque · Compañía de Formación del Estudio Dinzel · Dirección: Eric Dinzel y Flavia Kohut · Espacio: Complejo Belgrano",
  },
  {
    id: "rio",
    title: "Río",
    video: null,
    description:
      "Videodanza de Atto Numpaque y Yamila Begluemini, basada en una exploración de paisajes asociados a la ribera del Río de la Plata. Semilla, pájaro y árbol aparecen como pulsiones motoras internas desde las cuales co-crear una danza de tango a la luz del día, en la ribera.",
    credits: "Realización e interpretación: Atto Numpaque y Yamila Begluemini",
  },
];

type TechnicalSheet = {
  titulo: string;
  pregunta: string;
  parrafos: [string, string, string];
  video: { url: string; plataforma: string };
  personas: Array<{ nombre: string; instagram: string; roles: string[] }>;
  agradecimientos: { usuarios: string[]; motivo: string };
  datos: { mes: string; anio: number | ""; duracion: string; lugar: string };
};

type TechnicalPerson = TechnicalSheet["personas"][number];
type TechnicalCreditLine = { label: string; people: TechnicalPerson[] };

type Project = {
  id: string;
  title: string;
  video: string | null;
  subtitle?: string;
  description?: string;
  additionalDescription?: string[];
  credits?: ReactNode;
  ficha?: TechnicalSheet;
};

// Pegá aquí los objetos JSON exportados por admin/nuevaficha_compo.html.
const technicalSheets: TechnicalSheet[] = [
  {
    titulo: "TERNURA",
    pregunta: "¿Qué se ablanda cuando dos cuerpos se escuchan?",
    parrafos: [
      "Ternura fue una exploración de arquetipos femenino y masculino a través de la danza, usando herramientas del Tandava Tantra. Escuchando hacia adentro, fuimos descubriendo con curiosidad movimientos expresados desde lo genuino. Luego el tango, gran cuenco donde los cuerpos se encuentran, se abrazan y exploran un lenguaje irrepetible.",
      "Para manifestar lo arquetípico, observamos el rol que cada cuerpo ocupa frente al otro, cambiante, mutable. Respiramos, tocamos, aquietamos y amplificamos la escucha con todos los sentidos, para ablandar el juzgamiento y la reactividad. Así, cada movimiento es una oportunidad de ofrecer, recibir y aceptar el devenir.",
      "Muchas veces me pierdo en lo que se supone que debería hacer al bailar tango. Me pregunto cómo estudiar esa gramática de movimientos para encontrar lo propio en un cuerpo singular. Creo que Ternura es un camino para que el tango impregne nuestro ser genuino y cultive la experiencia de ser humanos danzantes.",
    ],
    video: {
      url: "https://player.vimeo.com/video/1254715001?autopause=0&player_id=0&app_id=58479",
      plataforma: "Vimeo",
    },
    personas: [
      { nombre: "Atto", instagram: "atto_numpaque", roles: ["Idea y dirección"] },
      {
        nombre: "Lucas Marques de Paiva",
        instagram: "lucasmarquesdepaiva",
        roles: ["Intérprete"],
      },
      {
        nombre: "Carolina Otharan",
        instagram: "carolinaotharan",
        roles: ["Intérprete"],
      },
      {
        nombre: "Isaias Marco",
        instagram: "isaiasmarcco",
        roles: ["Registro audiovisual"],
      },
    ],
    agradecimientos: {
      usuarios: ["urdhvayogatribunales"],
      motivo:
        "la amabilidad con que nos recibieron en este espacio del Macrocentro de la Ciudad de Buenos Aires y la disponibilidad de Laura",
    },
    datos: {
      mes: "Agosto",
      anio: 2024,
      duracion: "1:12",
      lugar: "Ciudad Autónoma de Buenos Aires",
    },
  },
];

const remainderRoleOrder = [
  "Música / Sonido",
  "Registro audiovisual",
  "Edición y montaje",
  "Color y postproducción",
  "Iluminación",
  "Vestuario",
  "Escenografía y objetos",
  "Asistencia de dirección",
  "Producción",
];

function getTechnicalCreditLines(ficha: TechnicalSheet) {
  const people = ficha.personas.filter((person) => person.nombre.trim());
  const directors = people.filter((person) => person.roles.includes("Idea y dirección"));
  const performers = people.filter((person) => person.roles.includes("Intérprete"));
  const lines: TechnicalCreditLine[] = [];
  if (directors.length) lines.push({ label: "Idea y dirección", people: directors });
  if (performers.length) lines.push({ label: "Intérpretes", people: performers });

  const directorGroups = new Map<string, TechnicalCreditLine>();
  for (const person of directors) {
    const assigned = remainderRoleOrder.filter((role) => person.roles.includes(role));
    if (!assigned.length) continue;
    const key = assigned.join("\u0000");
    const group = directorGroups.get(key) ?? { label: assigned.join(" · "), people: [] };
    group.people.push(person);
    directorGroups.set(key, group);
  }
  lines.push(...directorGroups.values());

  const otherGroups = new Map<string, TechnicalCreditLine & { order: number }>();
  for (const person of people.filter((item) => !item.roles.includes("Idea y dirección"))) {
    const assigned = remainderRoleOrder.filter((role) => person.roles.includes(role));
    if (!assigned.length) continue;
    const key = assigned.join("\u0000");
    const group = otherGroups.get(key) ?? {
      label: assigned.join(" · "),
      people: [],
      order: remainderRoleOrder.indexOf(assigned[0]),
    };
    group.people.push(person);
    otherGroups.set(key, group);
  }
  lines.push(...Array.from(otherGroups.values()).sort((a, b) => a.order - b.order));
  return lines;
}

function slugifyTitle(title: string) {
  return title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "obra";
}

const allProjects: Project[] = [
  projects[0],
  ...technicalSheets.map((ficha, index) => ({
    id: `ficha-${slugifyTitle(ficha.titulo)}-${index + 1}`,
    title: ficha.titulo,
    video: null,
    ficha,
  })),
  ...projects.slice(1),
];

export default function ComposicionPage() {
  return (
    <main className="page landscapes-page">
      <h1 className="sr-only">Composición Escénica</h1>
      {allProjects.map((project, index) => (
        <article
          className="landscape-project"
          id={project.id}
          key={project.id}
          aria-label={project.title}
        >
          <LandscapeFilm
            title={project.title}
            video={project.ficha ? project.ficha.video.url || null : project.video}
          />
          <div className="landscape-project__shade" aria-hidden="true" />
          <nav className="landscape-index" aria-label="Obras de Composición Escénica">
            {allProjects.map((item, itemIndex) => (
              <a
                aria-label={`Ir a ${item.title}`}
                aria-current={index === itemIndex ? "location" : undefined}
                href={`#${item.id}`}
                key={item.id}
              >
                {String(itemIndex + 1).padStart(2, "0")}
              </a>
            ))}
          </nav>
          <div className="landscape-project__info">
            <div className="landscape-project__eyebrow">
              Serie Paisajes · {String(index + 1).padStart(2, "0")} /{" "}
              {String(allProjects.length).padStart(2, "0")}
              {project.subtitle && <span> · {project.subtitle}</span>}
            </div>
            {!project.video && !project.ficha && (
              <h2 id={`${project.id}-title`} className="landscape-project__title">
                {project.title}
              </h2>
            )}
            <details className="landscape-project__details">
              <summary>Ficha del proyecto</summary>
              <div
                className={`landscape-project__copy${project.ficha ? " landscape-project__ficha-copy" : ""}`}
              >
                {project.ficha ? (
                  <>
                    <h2 className="landscape-project__ficha-title">{project.ficha.titulo}</h2>
                    <div className="landscape-project__ficha-divider" aria-hidden="true" />
                    {project.ficha.pregunta && (
                      <p className="landscape-project__question">{project.ficha.pregunta}</p>
                    )}
                    {project.ficha.parrafos.map((paragraph, paragraphIndex) =>
                      paragraph.trim() ? <p key={`${paragraphIndex}-${paragraph}`}>{paragraph}</p> : null,
                    )}
                    {getTechnicalCreditLines(project.ficha).length > 0 && (
                      <div className="landscape-project__credits">
                        {getTechnicalCreditLines(project.ficha).map((line) => (
                          <p className="landscape-project__credit-line" key={line.label}>
                            <strong>{line.label}:</strong>{" "}
                            {line.people.map((person, personIndex) => (
                              <span key={`${line.label}-${personIndex}-${person.nombre}`}>
                                {personIndex > 0 && " · "}
                                {person.nombre}
                                {person.instagram && (
                                  <>
                                    {" "}
                                    <a
                                      href={`https://www.instagram.com/${encodeURIComponent(person.instagram)}/`}
                                      target="_blank"
                                      rel="noreferrer"
                                    >
                                      @{person.instagram}
                                    </a>
                                  </>
                                )}
                              </span>
                            ))}
                          </p>
                        ))}
                      </div>
                    )}
                    {project.ficha.agradecimientos.usuarios.length > 0 &&
                      project.ficha.agradecimientos.motivo && (
                        <p className="landscape-project__thanks">
                          Agradecimiento especial a{" "}
                          {project.ficha.agradecimientos.usuarios.map((username, usernameIndex) => (
                            <span key={username}>
                              {usernameIndex > 0 &&
                                (usernameIndex === project.ficha!.agradecimientos.usuarios.length - 1
                                  ? " y "
                                  : ", ")}
                              <a
                                href={`https://www.instagram.com/${encodeURIComponent(username)}/`}
                                target="_blank"
                                rel="noreferrer"
                              >
                                @{username}
                              </a>
                            </span>
                          ))}
                          , por {project.ficha.agradecimientos.motivo}.
                        </p>
                      )}
                    {(() => {
                      const { mes, anio, duracion, lugar } = project.ficha!.datos;
                      const date = [mes, anio].filter(Boolean).join(" ");
                      const details = [date, duracion, lugar].filter(Boolean);
                      return details.length > 0 ? (
                        <p className="landscape-project__data">{details.join(" · ")}</p>
                      ) : null;
                    })()}
                  </>
                ) : (
                  <>
                    <p>{project.description}</p>
                    {project.additionalDescription?.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {project.credits && (
                      <p className="landscape-project__credits">{project.credits}</p>
                    )}
                  </>
                )}
              </div>
            </details>
          </div>
        </article>
      ))}
    </main>
  );
}
