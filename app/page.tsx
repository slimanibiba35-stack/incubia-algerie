// Rebuilt from the live page / (server-rendered HTML snapshot, 26/11/2026) by scripts/rebuild-from-live.mjs.
import type { Metadata } from "next"
import Link from "next/link"
import { Arrow } from "@/components/site/icons"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"
import { HomeIntro } from "@/components/site/home-intro"
import { HomeCta, HomeMethod, HomePoles, HomeResults, HomeWhy } from "@/components/site/home-sections"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export const metadata: Metadata = {}

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden w-full">
      <SiteHeader />
      {/* Redesign approved in the preview (20/11/2026): replaces the old hero, "Comment On Travaille",
          "Trois Leviers" and "Pourquoi Choisir" sections. Method/why texts are the live ones. */}
      <HomeIntro />
      <HomePoles />
      <HomeMethod />
      <HomeWhy />
      <HomeResults />
      <HomeCta />
      <section id="faq" className="ip-faq relative py-32 bg-[#F9FAF9] border-t border-[#E7EBE9]">
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0D1F1A] mb-6 tracking-tight">Questions fréquentes</h2>
            <p className="text-lg md:text-xl text-[#47534E] max-w-2xl mx-auto text-pretty">Tout ce que vous devez savoir sur nos services B2B</p>
          </div>
          <div>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="last:border-b-0 group bg-white border-2 border-[#E7EBE9] hover:border-[#1B1AFE]/30 rounded-2xl px-8 shadow-sm hover:shadow-lg data-[state=open]:shadow-xl data-[state=open]:border-[#1B1AFE]/50 transition-all overflow-hidden">
                <AccordionTrigger className="text-left font-bold text-[#0D1F1A] hover:text-[#1B1AFE] hover:no-underline py-6 text-lg transition-colors">
                  <span className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-[#1B1AFE]/10 to-[#CA9BFA]/10 flex items-center justify-center text-[#1B1AFE] font-bold text-sm mt-1">1</span>
                    <span className="flex-1">À qui s'adressent vos services B2B ?</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-[#47534E] pb-6 pt-2 pl-12 leading-relaxed text-base">
                  Nos services s'adressent aux entreprises algériennes établies : PME, structures commerciales et dirigeants qui veulent gagner en visibilité, acquérir des clients B2B ou mieux structurer leur activité.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="last:border-b-0 group bg-white border-2 border-[#E7EBE9] hover:border-[#1B1AFE]/30 rounded-2xl px-8 shadow-sm hover:shadow-lg data-[state=open]:shadow-xl data-[state=open]:border-[#1B1AFE]/50 transition-all overflow-hidden">
                <AccordionTrigger className="text-left font-bold text-[#0D1F1A] hover:text-[#1B1AFE] hover:no-underline py-6 text-lg transition-colors">
                  <span className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-[#1B1AFE]/10 to-[#CA9BFA]/10 flex items-center justify-center text-[#1B1AFE] font-bold text-sm mt-1">2</span>
                    <span className="flex-1">Comment se déroule le diagnostic gratuit ?</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-[#47534E] pb-6 pt-2 pl-12 leading-relaxed text-base">
                  Le diagnostic est un échange d'une heure par visio ou en présentiel. Nous analysons votre stratégie commerciale, votre présence digitale et vos processus. À la fin, vous recevez un plan d'action personnalisé avec des recommandations concrètes.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3" className="last:border-b-0 group bg-white border-2 border-[#E7EBE9] hover:border-[#1B1AFE]/30 rounded-2xl px-8 shadow-sm hover:shadow-lg data-[state=open]:shadow-xl data-[state=open]:border-[#1B1AFE]/50 transition-all overflow-hidden">
                <AccordionTrigger className="text-left font-bold text-[#0D1F1A] hover:text-[#1B1AFE] hover:no-underline py-6 text-lg transition-colors">
                  <span className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-[#1B1AFE]/10 to-[#CA9BFA]/10 flex items-center justify-center text-[#1B1AFE] font-bold text-sm mt-1">3</span>
                    <span className="flex-1">Quels sont vos tarifs pour les services B2B ?</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-[#47534E] pb-6 pt-2 pl-12 leading-relaxed text-base">
                  Nos tarifs dépendent de vos besoins : prospection B2B, création de site web, publicité digitale ou community management. Retrouvez le détail de nos packs sur notre page Tarifs, puis chaque prestation est affinée après un diagnostic gratuit.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4" className="last:border-b-0 group bg-white border-2 border-[#E7EBE9] hover:border-[#1B1AFE]/30 rounded-2xl px-8 shadow-sm hover:shadow-lg data-[state=open]:shadow-xl data-[state=open]:border-[#1B1AFE]/50 transition-all overflow-hidden">
                <AccordionTrigger className="text-left font-bold text-[#0D1F1A] hover:text-[#1B1AFE] hover:no-underline py-6 text-lg transition-colors">
                  <span className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-[#1B1AFE]/10 to-[#CA9BFA]/10 flex items-center justify-center text-[#1B1AFE] font-bold text-sm mt-1">4</span>
                    <span className="flex-1">Accompagnez-vous les entreprises en cours de création ?</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-[#47534E] pb-6 pt-2 pl-12 leading-relaxed text-base">
                  Nous n'accompagnons pas les projets au stade d'idée. Si votre entreprise n'est pas encore créée, consultez notre Guide Entreprises pour les étapes de création et les dispositifs publics utiles. Nous intervenons surtout une fois la structure enregistrée et les priorités commerciales clarifiées.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5" className="last:border-b-0 group bg-white border-2 border-[#E7EBE9] hover:border-[#1B1AFE]/30 rounded-2xl px-8 shadow-sm hover:shadow-lg data-[state=open]:shadow-xl data-[state=open]:border-[#1B1AFE]/50 transition-all overflow-hidden">
                <AccordionTrigger className="text-left font-bold text-[#0D1F1A] hover:text-[#1B1AFE] hover:no-underline py-6 text-lg transition-colors">
                  <span className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-[#1B1AFE]/10 to-[#CA9BFA]/10 flex items-center justify-center text-[#1B1AFE] font-bold text-sm mt-1">5</span>
                    <span className="flex-1">Dans quels secteurs intervenez-vous ?</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-[#47534E] pb-6 pt-2 pl-12 leading-relaxed text-base">
                  Nous intervenons dans tous les secteurs : tech, industrie, services, commerce, BTP, santé, éducation, etc. Nos méthodes de prospection B2B et de digitalisation s'adaptent à votre marché et à votre cible.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-6" className="last:border-b-0 group bg-white border-2 border-[#E7EBE9] hover:border-[#1B1AFE]/30 rounded-2xl px-8 shadow-sm hover:shadow-lg data-[state=open]:shadow-xl data-[state=open]:border-[#1B1AFE]/50 transition-all overflow-hidden">
                <AccordionTrigger className="text-left font-bold text-[#0D1F1A] hover:text-[#1B1AFE] hover:no-underline py-6 text-lg transition-colors">
                  <span className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-[#1B1AFE]/10 to-[#CA9BFA]/10 flex items-center justify-center text-[#1B1AFE] font-bold text-sm mt-1">6</span>
                    <span className="flex-1">Comment mesurez-vous les résultats ?</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-[#47534E] pb-6 pt-2 pl-12 leading-relaxed text-base">
                  Nous suivons les KPIs clés : portée, engagement, croissance d'abonnés, clics et conversions. Des rapports détaillés vous sont transmis régulièrement avec des recommandations actionnables.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
          <div className="ip-faq-more">
            <p>Vous ne trouvez pas la réponse à votre question ?</p>
            <Link className="ip-btn ip-btn--primary" href="/contact">Contacter notre équipe<Arrow /></Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
