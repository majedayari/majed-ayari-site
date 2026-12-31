import { CASES } from "@/lib/cases";
import { CAREER, EDUCATION, GBP, PROOFS, SITE, SOCIALS } from "@/lib/data";
import { PAGES } from "@/lib/structure";
import { Offices } from "@/components/Offices";

/** Corps de /a-propos/ (H02) : identité, parcours vérifiable, comptes pilotés, profils.
 *  N'affirmer ici que ce qui est sourcé (CAREER, PROOFS, CASES, CERTIFICATIONS) : pas d'année ni de chiffre inventé. */
const LINKEDIN = SOCIALS.find((s) => s.label === "LinkedIn")!.href;
const EXT = "font-medium text-accent hover:underline";

export function ProfileContent() {
  return (
    <div className="grid gap-12 lg:grid-cols-[320px_1fr]">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SITE.photo}
          alt={`${SITE.name}, consultant SEO, Google Ads et référencement IA`}
          width={400}
          height={400}
          className="w-full max-w-xs -rotate-2 border-[12px] border-accent object-cover grayscale"
        />
        <div className="mt-8">
          <Offices />
        </div>
      </div>

      <div className="space-y-10">
        <section aria-labelledby="qui">
          <h2 id="qui">Qui est Majed Ayari</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Je suis Majed Ayari, consultant SEO, Google Ads, Meta Ads et visibilité dans les IA (GEO). {SITE.workFrom}
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            Je partage mon temps entre une agence numérique de Québec, où je suis Senior Media Buyer et spécialiste GEO depuis septembre 2022, et mon activité de
            consultant indépendant. Si vous me confiez un projet par ce site, c'est moi qui fais le travail.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            J'ai commencé comme développeur web, en 2009. Le référencement est venu ensuite, puis la publicité. Je travaille en français, sur des comptes qui restent à votre nom.
          </p>
        </section>

        <section aria-labelledby="parcours">
          <h2 id="parcours">Mon parcours depuis 2009</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Les intitulés et les dates sont ceux de <a href={LINKEDIN} target="_blank" rel="me noopener" className={EXT}>mon profil LinkedIn</a>. J'ai occupé deux postes à la fois de janvier 2012 à janvier 2013, puis de février à août 2016.
          </p>
          <ol className="mt-5 space-y-5 border-l-4 border-accent pl-5">
            {CAREER.map((j) => (
              <li key={j.start}>
                <p className="mono text-accent">{j.period}</p>
                <h3 className="mt-1 max-w-none text-base font-bold text-ink">
                  {[j.role, j.org, j.place].filter(Boolean).join(", ")}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{j.text}</p>
              </li>
            ))}
            <li>
              <p className="mono text-accent">{EDUCATION.period}</p>
              <h3 className="mt-1 max-w-none text-base font-bold text-ink">{EDUCATION.degree}, {EDUCATION.school}</h3>
            </li>
          </ol>
        </section>

        <section aria-labelledby="references">
          <h2 id="references">Conférence, livre blanc et étude de cas</h2>
          <ul className="mt-5 space-y-4">
            <li className="leading-relaxed text-muted">
              Le 11 janvier 2019, je suis intervenu au SEO CAMP Day de Lille, une journée de conférences sur le référencement. L'association SEO CAMP s'appelle aujourd'hui FePSeM. Le{" "}
              <a href={PROOFS[0].url} target="_blank" rel="noopener" className={EXT}>compte rendu d'Axecibles</a> cite mes tests parmi ceux d'autres experts : un site au contenu absent ou dupliqué se positionne mal.
            </li>
            <li className="leading-relaxed text-muted">
              Je suis l'un des neuf experts du livre blanc de Rocketlinks,{" "}
              <a href={PROOFS[1].url} target="_blank" rel="noopener" className={EXT}>« Les secrets du netlinking révélés par 9 experts SEO »</a>. J'y figure comme consultant SEO chez Satoripop, aux côtés d'Olivier Andrieu (Abondance) et d'Olivier Duffez (WebRankInfo).
            </li>
            {CASES.map((c) => {
              const page = PAGES.find((p) => p.id === c.id);
              return (
                <li key={c.id} className="leading-relaxed text-muted">
                  {c.service} pour {c.client}, {c.period.toLowerCase()} :{" "}
                  <a href={page?.url ?? "/etudes-de-cas/"} className={EXT}>lire l'étude de cas</a>.
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="certifs">
          <h2 id="certifs">Certifications vérifiables</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Je détiens quatre certifications valides au 31 décembre 2026 : Google Ads pour le Réseau Display, Display &amp; Video 360, Campaign Manager 360 et Klaviyo.
            Mon nom et la date d'obtention figurent sur la page publique de chacune. Les liens sont dans <a href="#preuves" className={EXT}>la liste des badges</a>, plus bas.
          </p>
        </section>

        <section aria-labelledby="profils">
          <h2 id="profils">Me retrouver en ligne</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Plusieurs personnes portent le nom de Majed Ayari. Ce sont mes profils :
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <li><a href={GBP.mapsUrl} target="_blank" rel="me noopener" className="font-medium text-accent hover:underline">Fiche Google</a></li>
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="me noopener" className="font-medium text-accent hover:underline">{s.label}</a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
