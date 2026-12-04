import type { Metadata } from "next";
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

export default function ComposicionPage() {
  return (
    <main className="page landscapes-page">
      <h1 className="sr-only">Composición Escénica</h1>
      {projects.map((project, index) => (
        <article
          className="landscape-project"
          id={project.id}
          key={project.id}
          aria-label={project.title}
        >
          <LandscapeFilm title={project.title} video={project.video} />
          <div className="landscape-project__shade" aria-hidden="true" />
          <nav className="landscape-index" aria-label="Obras de Composición Escénica">
            {projects.map((item, itemIndex) => (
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
              {String(projects.length).padStart(2, "0")}
              {project.subtitle && <span> · {project.subtitle}</span>}
            </div>
            {!project.video && (
              <h2 id={`${project.id}-title`} className="landscape-project__title">
                {project.title}
              </h2>
            )}
            <details className="landscape-project__details">
              <summary>Ficha del proyecto</summary>
              <div className="landscape-project__copy">
                <p>{project.description}</p>
                {project.additionalDescription?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {project.credits && (
                  <p className="landscape-project__credits">{project.credits}</p>
                )}
              </div>
            </details>
          </div>
        </article>
      ))}
    </main>
  );
}
