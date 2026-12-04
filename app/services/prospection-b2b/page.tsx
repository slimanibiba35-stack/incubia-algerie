// Rebuilt from the live page /services/prospection-b2b (server-rendered HTML snapshot, 26/11/2026) by scripts/rebuild-from-live.mjs.
import type { Metadata } from "next"
import Link from "next/link"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { Arrow } from "@/components/site/icons"

export const metadata: Metadata = {
  "title": {
    "absolute": "Prospection B2B | Génération de Leads & CRM | Incubia | Incubia Algérie"
  },
  "description": "Service de prospection B2B : génération de leads qualifiés, LinkedIn outreach, cold email et setup CRM pour votre entreprise en Algérie."
}

export default function ServicesProspectionB2bPage() {
  return (
    <main className="min-h-screen bg-white">
      <SiteHeader />
      <section className="pt-32 pb-20 bg-[#F9FAF9] border-b border-[#E7EBE9]">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1B1AFE]/10 text-[#1B1AFE] text-sm font-semibold mb-6"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-target w-4 h-4">
  <circle cx="12" cy="12" r="10"></circle>
  <circle cx="12" cy="12" r="6"></circle>
  <circle cx="12" cy="12" r="2"></circle>
</svg>Service</div>
            <h1 className="text-4xl lg:text-5xl font-bold text-[#0D1F1A] mb-6 tracking-tight text-balance">Générez des leads qualifiés B2B</h1>
            <p className="text-xl text-[#47534E] mb-8 text-pretty">Prospection multi-canal, LinkedIn outreach, cold email et CRM pour alimenter votre pipeline commercial avec des prospects qualifiés</p>
            <div className="ip-ctas justify-center">
              <Link className="ip-btn ip-btn--primary" href="/contact">Demander un devis<Arrow /></Link>
              <Link className="ip-btn ip-btn--outline" href="/tarifs">Voir les tarifs</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0D1F1A] mb-4">Notre approche de la prospection</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded-2xl border border-[#E7EBE9] bg-white">
              <div className="w-14 h-14 rounded-[14px] bg-[#1B1AFE]/[0.08] text-[#1B1AFE] flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users w-7 h-7" aria-hidden="true">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0D1F1A] mb-3">Génération de Leads</h3>
              <p className="text-[#47534E] leading-relaxed">Identification et qualification de prospects adaptés à votre cible B2B</p>
            </div>
            <div className="p-8 rounded-2xl border border-[#E7EBE9] bg-white">
              <div className="w-14 h-14 rounded-[14px] bg-[#1B1AFE]/[0.08] text-[#1B1AFE] flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin w-7 h-7" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect width="4" height="12" x="2" y="9"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0D1F1A] mb-3">LinkedIn Outreach</h3>
              <p className="text-[#47534E] leading-relaxed">Campagnes de prospection ciblée sur LinkedIn pour atteindre les décideurs</p>
            </div>
            <div className="p-8 rounded-2xl border border-[#E7EBE9] bg-white">
              <div className="w-14 h-14 rounded-[14px] bg-[#1B1AFE]/[0.08] text-[#1B1AFE] flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail w-7 h-7" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0D1F1A] mb-3">Cold Email</h3>
              <p className="text-[#47534E] leading-relaxed">Séquences d'emails personnalisés avec taux d'ouverture optimisé</p>
            </div>
            <div className="p-8 rounded-2xl border border-[#E7EBE9] bg-white">
              <div className="w-14 h-14 rounded-[14px] bg-[#1B1AFE]/[0.08] text-[#1B1AFE] flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chart-column w-7 h-7" aria-hidden="true">
                  <path d="M3 3v16a2 2 0 0 0 2 2h16"></path>
                  <path d="M18 17V9"></path>
                  <path d="M13 17V5"></path>
                  <path d="M8 17v-3"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#0D1F1A] mb-3">Setup CRM</h3>
              <p className="text-[#47534E] leading-relaxed">Configuration et optimisation de votre CRM pour un suivi efficace</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-[#F9FAF9]">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#0D1F1A] mb-4">Notre processus en 4 étapes</h2>
            <p className="text-lg text-[#47534E]">Méthodologie éprouvée pour maximiser votre pipeline commercial</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="relative">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#1B1AFE] text-white flex items-center justify-center text-2xl font-bold tabular-nums mx-auto mb-4">1</div>
                <h3 className="text-lg font-bold text-[#0D1F1A] mb-2">Audit</h3>
                <p className="text-sm text-[#47534E]">Analyse de votre marché cible, étude de la concurrence et définition de l'ICP</p>
              </div>
              <div className="hidden md:block absolute top-8 left-[calc(50%+40px)] right-[calc(-50%+40px)] h-px bg-[#E7EBE9]" aria-hidden="true"></div>
            </div>
            <div className="relative">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#1B1AFE] text-white flex items-center justify-center text-2xl font-bold tabular-nums mx-auto mb-4">2</div>
                <h3 className="text-lg font-bold text-[#0D1F1A] mb-2">Setup</h3>
                <p className="text-sm text-[#47534E]">Configuration du CRM, création des scripts de prospection et des séquences</p>
              </div>
              <div className="hidden md:block absolute top-8 left-[calc(50%+40px)] right-[calc(-50%+40px)] h-px bg-[#E7EBE9]" aria-hidden="true"></div>
            </div>
            <div className="relative">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#1B1AFE] text-white flex items-center justify-center text-2xl font-bold tabular-nums mx-auto mb-4">3</div>
                <h3 className="text-lg font-bold text-[#0D1F1A] mb-2">Lancement</h3>
                <p className="text-sm text-[#47534E]">Mise en place des campagnes de prospection multi-canal</p>
              </div>
              <div className="hidden md:block absolute top-8 left-[calc(50%+40px)] right-[calc(-50%+40px)] h-px bg-[#E7EBE9]" aria-hidden="true"></div>
            </div>
            <div className="relative">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#1B1AFE] text-white flex items-center justify-center text-2xl font-bold tabular-nums mx-auto mb-4">4</div>
                <h3 className="text-lg font-bold text-[#0D1F1A] mb-2">Optimisation</h3>
                <p className="text-sm text-[#47534E]">Analyse des résultats, itération et optimisation continue des campagnes</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-[#F9FAF9]">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0D1F1A] mb-4">Questions fréquentes</h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="p-6 rounded-2xl border border-[#E7EBE9] bg-white">
              <h3 className="font-semibold text-[#0D1F1A] mb-2">Qu'est-ce que la prospection B2B ?</h3>
              <p className="text-[#47534E] leading-relaxed text-sm">La prospection B2B est l'ensemble des techniques utilisées pour identifier et contacter des entreprises susceptibles d'acheter vos produits ou services. Cela inclut le cold email, le LinkedIn outreach, et le démarchage téléphonique.</p>
            </div>
            <div className="p-6 rounded-2xl border border-[#E7EBE9] bg-white">
              <h3 className="font-semibold text-[#0D1F1A] mb-2">Combien de temps avant de voir des résultats ?</h3>
              <p className="text-[#47534E] leading-relaxed text-sm">Les premiers résultats apparaissent généralement dans les 2 à 4 semaines après le lancement des campagnes. Le pipeline se stabilise après 2 à 3 mois d'optimisation continue.</p>
            </div>
            <div className="p-6 rounded-2xl border border-[#E7EBE9] bg-white">
              <h3 className="font-semibold text-[#0D1F1A] mb-2">Quel CRM recommandez-vous ?</h3>
              <p className="text-[#47534E] leading-relaxed text-sm">Nous travaillons avec HubSpot, Pipedrive et Salesforce selon vos besoins et votre budget. Le choix dépend de la taille de votre équipe et de la complexité de votre cycle de vente.</p>
            </div>
            <div className="p-6 rounded-2xl border border-[#E7EBE9] bg-white">
              <h3 className="font-semibold text-[#0D1F1A] mb-2">Comment qualifiez-vous les leads ?</h3>
              <p className="text-[#47534E] leading-relaxed text-sm">Chaque lead est qualifié selon votre ICP (Ideal Customer Profile) : taille d'entreprise, secteur d'activité, poste du contact, budget potentiel et intention d'achat. Seuls les leads correspondant à vos critères vous sont transmis.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="rounded-[28px] bg-[#1B1AFE] px-6 py-14 sm:p-14 text-white text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-balance">Parlons de votre prospection</h2>
              <p className="text-lg mb-8 text-white/90 text-pretty">Demandez un devis gratuit et recevez une stratégie de prospection B2B personnalisée</p>
              <Link className="ip-btn ip-btn--light" href="/contact">Demander un devis<Arrow /></Link>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
