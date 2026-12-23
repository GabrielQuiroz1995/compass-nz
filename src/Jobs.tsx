export function useMarket(radar: boolean) {
  const [data, setData] = useState(snapshot);
  const [offline, setOffline] = useState(location.protocol === "file:");
  useEffect(() => {
    if (radar || location.protocol === "file:") return;
    const controller = new AbortController();
    fetch("https://gabrielquiroz1995.github.io/gabriel-portfolio/compass.json", { cache: "no-store", signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((next) => {
        if (
          !next.total ||
          next.end < snapshot.end ||
          ![next.daily, next.skills, next.sources, next.companies].every(
            Array.isArray,
          )
        )
          throw Error();
        setData(next);
      })
      .catch(() => {
        if (!controller.signal.aborted) setOffline(true);
      });
    return () => controller.abort();
  }, [radar]);
  return { data, offline };
}
import { useEffect, useState } from "react";
import snapshot from "./market.json";
import "./jobs.css";
const sites: Record<string, string> = {
  linkedin: "LinkedIn",
  trademe: "Trade Me Jobs",
  seek: "SEEK",
};
const portals = [
  ["SEEK", "https://www.seek.co.nz/"],
  ["LinkedIn", "https://www.linkedin.com/jobs/"],
  ["Trade Me Jobs", "https://www.trademe.co.nz/a/jobs"],
];
export function Jobs({ es, radar }: { es: boolean; radar: boolean }) {
  const t = (en: string, sp: string) => (es ? sp : en);
  const [view, setView] = useState(0);
  const { data, offline } = useMarket(radar);
  const groups = [data.skills, data.sources, data.companies];
  const titles = [
    t("Technologies", "Tecnologías"),
    t("Job boards", "Portales"),
    t("Advertisers", "Anunciantes"),
  ];
  return (
    <div className="jobs">
      <small>
        {radar
          ? t(
              "Job search · Local application",
              "Buscador de empleo · Aplicación local",
            )
          : t(
              "Community dashboard · Radar NZ API",
              "Dashboard comunitario · API de Radar NZ",
            )}
      </small>
      {radar ? (
        <>
          <p>
            {t(
              "Search the listings already stored in Radar NZ or collect new results from the job boards you choose. Both routes use the same API that powers Compass NZ.",
              "Consulta los anuncios almacenados en Radar NZ o inicia una búsqueda en los portales que elijas. Ambas opciones usan la misma API que alimenta Compass NZ.",
            )}
          </p>
          <div className="panel">
            <code>01 / GET /api/catalog</code>
            <h3>{t("Browse stored listings", "Consultar el catálogo")}</h3>
            <p>
              {t(
                "Review earlier results, save interesting roles and open the original listing to apply.",
                "Revisa resultados anteriores, guarda las vacantes que te interesan y abre el anuncio original para postular.",
              )}
            </p>
          </div>
          <div className="panel">
            <code>02 / POST /api/search</code>
            <h3>{t("Run a new search", "Iniciar una búsqueda")}</h3>
            <p>
              {t(
                "Enter keywords, choose portals and set a limit per search. Check the history for new listings and incomplete results.",
                "Escribe palabras clave, elige portales y define el límite por búsqueda. Consulta el historial para ver anuncios nuevos y resultados parciales.",
              )}
            </p>
          </div>
          <p>React · TypeScript · FastAPI · PostgreSQL</p>
          <p>
            {t(
              "Searches run in the local Radar NZ app. This portfolio only displays aggregated results.",
              "Las búsquedas se ejecutan en la aplicación local Radar NZ. El portafolio solo muestra datos agregados.",
            )}
          </p>
        </>
      ) : (
        <>
          <p>
            {t(
              "Which skills appear in job ads, where are they listed and who is hiring? Use these observations to plan your search in New Zealand.",
              "¿Qué tecnologías mencionan las ofertas, dónde se publican y quién contrata? Usa estas señales para orientar tu búsqueda de empleo en Nueva Zelanda.",
            )}
          </p>
          <div className="panel">
            <small>
              {t("Collection window", "Periodo de captura")} · {data.start} —{" "}
              {data.end}
            </small>
            <p>
              {data.total} {t("listings", "anuncios")} · {data.detailed}{" "}
              {t("detailed records", "fichas detalladas")} · {data.days}{" "}
              {t(
                data.days === 1 ? "collection day" : "collection days",
                data.days === 1 ? "día de captura" : "días de captura",
              )}
            </p>
            {offline && <p>{t("Offline snapshot", "Copia local")}</p>}
            {data.partial && (
              <p className="warning">
                {t(
                  "Partial coverage on the latest collection day. Some sources or descriptions were unavailable.",
                  "Cobertura parcial en la última captura. Faltan fuentes o descripciones.",
                )}
              </p>
            )}
            <details>
              <summary>
                {t("Daily observations", "Observaciones por día")}
              </summary>
              <p>
                {t(
                  "Listings seen per day before grouping. A listing may appear on several days.",
                  "Anuncios observados por día antes de agrupar. Un anuncio puede aparecer en varios días.",
                )}
              </p>
              {data.daily
                .slice()
                .reverse()
                .map(([date, n]) => (
                  <div className="measure" key={date}>
                    <span>{date}</span>
                    <div>
                      <i
                        style={{
                          width:
                            (100 * Number(n)) /
                              Math.max(
                                ...data.daily.map((pair) => Number(pair[1])),
                              ) +
                            "%",
                        }}
                      />
                    </div>
                    <b>{n}</b>
                  </div>
                ))}
            </details>
            <div className="metrics">
              {titles.map((title, i) => (
                <button
                  key={i}
                  aria-pressed={view === i}
                  onClick={() => setView(i)}
                >
                  {title}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              {groups[view].map(([name, n]) => (
                <div key={name} className="measure">
                  <span>{sites[String(name)] || name}</span>
                  <div>
                    <i
                      style={{ width: (Number(n) / data.total) * 100 + "%" }}
                    />
                  </div>
                  <b>{n}</b>
                </div>
              ))}
            </div>
            <p>
              {
                [
                  t(
                    "Each tracked technology counts once per ad. A mention is not necessarily a requirement.",
                    "Cada tecnología rastreada cuenta una vez por anuncio. Una mención no implica que sea un requisito.",
                  ),
                  t(
                    "One listing can appear on several sites. Counts reflect our searches, not each site’s market share.",
                    "Un anuncio puede aparecer en varios sitios. Las cifras reflejan nuestras búsquedas, no la cuota de mercado de cada portal.",
                  ),
                  t(
                    "Up to five names from the employer field. They may be employers or agencies, not verified individual recruiters.",
                    "Hasta cinco nombres del campo empresa. Pueden ser empleadores o agencias, no reclutadores individuales verificados.",
                  ),
                ][view]
              }
            </p>
          </div>
          <p>
            {t(
              "Our daily Auckland searches target SEEK, Trade Me Jobs and LinkedIn. Only sites with matching listings appear in the chart. It does not represent all of New Zealand. Check that each vacancy is still open.",
              "Buscamos a diario en SEEK, Trade Me Jobs y LinkedIn para Auckland. El gráfico muestra solo los portales con anuncios encontrados. No representa todo el país. Verifica que cada oferta siga abierta.",
            )}
          </p>
          <h2>{t("Put the data to work", "Cómo usar estos datos")}</h2>
          <ol>
            <li>
              {t(
                "Combine a role and a skill, such as “Data Analyst SQL”. Filter by city and date on two job boards.",
                "Combina un cargo y una habilidad, por ejemplo “Data Analyst SQL”. Filtra por ciudad y fecha en dos portales.",
              )}
            </li>
            <li>
              {t(
                "Check the employer’s careers page before applying. Compare requirements and avoid sending duplicate applications.",
                "Confirma la oferta en la web de la empresa. Compara requisitos y evita postular dos veces al mismo cargo.",
              )}
            </li>
            <li>
              {t(
                "If a recruiter is listed, use the public contact channel. Mention the vacancy reference, a relevant example of your work and one specific question.",
                "Si figura un reclutador, usa el canal de contacto publicado. Incluye la referencia de la vacante, un ejemplo de tu trabajo y una pregunta concreta.",
              )}
            </li>
          </ol>
          <div className="links">
            {portals.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noreferrer">
                {name} ↗
              </a>
            ))}
          </div>
          <details>
            <summary>{t("How we count", "Cómo contamos")}</summary>
            <p>
              {t(
                "The Radar NZ API groups matching titles, employers and locations across sites. We scan titles and descriptions for a fixed list of keywords across the 30 days ending on the latest capture. Partial descriptions can miss skills.",
                "La API de Radar NZ agrupa coincidencias de cargo, empresa y ubicación entre portales. Buscamos una lista fija de términos en títulos y descripciones durante los 30 días hasta la última captura. Las fichas parciales pueden omitir habilidades.",
              )}
            </p>
          </details>
        </>
      )}
    </div>
  );
}
