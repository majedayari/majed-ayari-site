"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import { SITE } from "@/lib/data";
import { track } from "@/lib/track";
import { Reveal } from "./ui/Reveal";
import { DrawCheck } from "./anime/DrawCheck";
import { Offices } from "./Offices";

const PROJECT_TYPES = ["Formule Demandes (Google Ads + Meta Ads)", "Formule Visibilité (SEO + GEO)", "Formule Pilotage complet", "Un seul canal", "Automatisation IA", "Audit ou mission ponctuelle", "Formation", "Je ne sais pas encore"];
const FORM_ID = "demande-devis";
const BUDGETS = ["À définir ensemble", "Moins de 1 000 DT par mois", "1 000 à 2 500 DT par mois", "Plus de 2 500 DT par mois"];

/** Formulaire de demande (ouvre le client mail, pas de back-end). Réutilisé par la page Contact et par l'accueil. */
export function QuoteFormCard() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    type: PROJECT_TYPES[0],
    budget: BUDGETS[0],
    message: "",
  });

  // Contexte commun aux événements envoyés à Tag Manager (lib/track.ts) : aucune donnée personnelle.
  const started = useRef(false);
  const context = () => ({
    form_id: FORM_ID,
    form_name: "Demande de devis",
    form_location: window.location.pathname,
    devise_affichee: document.documentElement.dataset.cur ?? "TND",
  });

  const update = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    // Première saisie : le visiteur commence le formulaire.
    if (!started.current) {
      started.current = true;
      track({ event: "form_start", ...context(), premier_champ: key });
    }
    setForm({ ...form, [key]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Demande de devis — ${form.type} (${form.name})`);
    const body = encodeURIComponent(
      `Nom : ${form.name}\nEmail : ${form.email}\nTéléphone : ${form.phone}\n` +
        `Type de projet : ${form.type}\nBudget : ${form.budget}\n\nProjet :\n${form.message}`
    );
    // Le formulaire ouvre le logiciel de messagerie : l'événement marque la demande préparée, pas l'e-mail envoyé.
    track({
      event: "form_submit",
      ...context(),
      type_projet: form.type,
      budget: form.budget,
      telephone_renseigne: form.phone.trim() !== "",
      longueur_message: form.message.trim().length,
    });
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const fieldClass =
    "w-full text-sm";

  return (
    <>
    {sent ? (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <DrawCheck size={64} className="text-accent" />
        <h3 className="mt-5 font-display text-xl font-bold text-ink">
          Votre client mail s'est ouvert
        </h3>
        <p className="mt-2 max-w-sm text-sm text-muted">
          Envoyez le message pré-rempli et je vous réponds très vite. Un
          souci&nbsp;? Écrivez directement à {SITE.email}.
        </p>
      </div>
    ) : (
      <form id={FORM_ID} name={FORM_ID} onSubmit={handleSubmit} className="grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="qf-name" className="mono mb-1.5 block text-muted">
              Nom complet
            </label>
            <input id="qf-name"
              required
              value={form.name}
              onChange={update("name")}
              placeholder="Votre nom"
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="qf-email" className="mono mb-1.5 block text-muted">
              Email
            </label>
            <input id="qf-email"
              required
              type="email"
              value={form.email}
              onChange={update("email")}
              placeholder="vous@entreprise.com"
              className={fieldClass}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="qf-phone" className="mono mb-1.5 block text-muted">
              Téléphone
            </label>
            <input id="qf-phone"
              value={form.phone}
              onChange={update("phone")}
              placeholder="Optionnel"
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="qf-type" className="mono mb-1.5 block text-muted">
              Type de projet
            </label>
            <select id="qf-type" value={form.type} onChange={update("type")} className={fieldClass}>
              {PROJECT_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="qf-budget" className="mono mb-1.5 block text-muted">
            Budget mensuel
          </label>
          <select id="qf-budget" value={form.budget} onChange={update("budget")} className={fieldClass}>
            {BUDGETS.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="qf-message" className="mono mb-1.5 block text-muted">
            Votre projet
          </label>
          <textarea id="qf-message"
            required
            rows={4}
            value={form.message}
            onChange={update("message")}
            placeholder="Objectifs, contexte, échéances…"
            className={`${fieldClass} resize-none`}
          />
        </div>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="btn-primary mt-2 w-full"
        >
          Envoyer ma demande
          <Send className="h-4 w-4" />
        </motion.button>
      </form>
    )}
    </>
  );
}

export function QuoteForm() {
  return (
    <section id="contact" className="sx">
      <div className="container-content grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <span className="lab">Devis gratuit</span>
          <h2>
            Parlez-moi de votre projet
          </h2>
          <p className="mt-6 leading-relaxed text-muted">
            Décrivez votre situation en quelques lignes. Je reviens vers vous sous
            48 h avec un premier diagnostic et les pistes prioritaires — sans
            engagement.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-ink/80">
            {[
              "Réponse personnalisée sous 48 h",
              "Premier diagnostic offert",
              "Aucun engagement, aucun jargon",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-accent" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <p className="text-sm font-semibold text-ink">{SITE.workFrom}</p>
            <div className="mt-4">
              <Offices />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="border border-ink/15 bg-cream p-7 sm:p-9">
            <QuoteFormCard />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
