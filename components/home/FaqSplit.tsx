import { FAQS } from "@/lib/data";
import { FaqList } from "@/components/PageSections";

/** FAQ en deux colonnes sur fond clair : titre et relance à gauche, questions repliables à droite. */
export function FaqSplit() {
  return (
    <section className="sx on-light" id="faq" aria-labelledby="faq-titre">
      <div className="container faqsplit">
        <div className="faqsplit__a">
          <p className="lab">FAQ</p>
          <h2 id="faq-titre">Vos questions, <span>mes réponses.</span></h2>
          <p>Une autre question ? Écrivez-moi, je réponds moi-même.</p>
          <div className="actions">
            <a href="/contact/" className="btn btn--dark">Poser une question →</a>
          </div>
        </div>
        <FaqList items={FAQS.map((f) => ({ q: f.question, a: f.answer }))} open />
      </div>
    </section>
  );
}
