import type { Metadata } from "next";
import Image from "next/image";
import { Logo } from "@/components/logo";
import { QuickLeadForm } from "@/components/quick-lead-form";
import { SiteFooter } from "@/components/site-footer";
import { nyckolasPhoto } from "@/content/photo";

export const metadata: Metadata = {
  title: "ONZE | Clientes todos os dias com tráfego pago",
  description:
    "Meta Ads, Google Ads e automações para sua empresa captar clientes com previsibilidade. Diagnóstico gratuito.",
};

// Versão enxuta da landing page: menos escrita, direto ao ponto.
// Estrutura: promessa + formulário, prova em números, o que fazemos,
// como funciona, quem faz e CTA final.
const numbers = [
  { value: "R$ 100 mil+", label: "de investimento gerenciado" },
  { value: "100+", label: "campanhas ativas" },
  { value: "2 anos", label: "de experiência em tráfego pago" },
];

const services = [
  {
    title: "Meta Ads e Google Ads",
    text: "Anúncios para quem já procura o que você vende.",
  },
  {
    title: "Automação de atendimento",
    text: "Lead chegou, a conversa começa na hora. Sem perder cliente por demora.",
  },
  {
    title: "Acompanhamento de verdade",
    text: "Relatório claro e reunião de alinhamento. Você sabe onde cada real foi.",
  },
];

const steps = [
  { title: "Diagnóstico", text: "Você se cadastra e eu analiso seu cenário." },
  { title: "Estratégia", text: "Montamos a campanha certa para o seu nicho." },
  { title: "Clientes", text: "Campanha no ar, otimização contínua e leads chegando." },
];

export default function HomePage() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line/60 bg-ink/85 backdrop-blur-xl">
        <div className="shell flex h-16 items-center justify-between gap-6">
          <a href="#topo" aria-label="ONZE — ir para o início">
            <Logo markClassName="h-7" />
          </a>
          <a
            href="#cadastro"
            className="inline-flex h-10 items-center rounded-full bg-fg px-5 text-[0.8125rem] font-semibold text-ink transition-colors hover:bg-brand hover:text-white"
          >
            Diagnóstico gratuito
          </a>
        </div>
      </header>

      <main id="topo">
        {/* Promessa + formulário */}
        <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_30rem_at_70%_-10%,rgba(124,58,237,0.28),transparent_60%)]"
          />
          <div className="shell relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <p className="eyebrow">ONZE · Tráfego pago</p>
              <h1 className="mt-4 font-display text-[clamp(2.4rem,5.5vw,4rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-fg">
                Clientes todos os dias.
                <span className="block bg-gradient-to-b from-fg/95 via-brand-light/90 to-muted bg-clip-text text-transparent">
                  Sem depender de indicação.
                </span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
                Anúncios no Meta e no Google + automação de atendimento para
                sua empresa captar cliente com previsibilidade.
              </p>
              <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-4">
                {numbers.map((item) => (
                  <li key={item.label}>
                    <span className="block font-display text-2xl font-semibold text-fg">
                      {item.value}
                    </span>
                    <span className="mt-0.5 block max-w-[10rem] text-[0.8125rem] text-muted">
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div id="cadastro" className="scroll-mt-28">
              <QuickLeadForm />
            </div>
          </div>
        </section>

        {/* O que fazemos */}
        <section className="py-14 md:py-20" aria-labelledby="v2-services">
          <div className="shell">
            <h2
              id="v2-services"
              className="font-display text-[clamp(1.7rem,3.5vw,2.5rem)] font-semibold tracking-[-0.03em] text-fg"
            >
              O que a ONZE faz por você
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="rounded-2xl border border-line bg-surface/45 p-6"
                >
                  <h3 className="font-display text-lg font-semibold text-fg">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                    {service.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Como funciona */}
        <section className="py-14 md:py-20" aria-labelledby="v2-steps">
          <div className="shell">
            <h2
              id="v2-steps"
              className="font-display text-[clamp(1.7rem,3.5vw,2.5rem)] font-semibold tracking-[-0.03em] text-fg"
            >
              Como funciona
            </h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-line bg-surface/45 p-6"
                >
                  <span className="font-display text-sm font-semibold text-brand-light">
                    0{index + 1}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-fg">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Quem faz */}
        <section className="py-14 md:py-20" aria-labelledby="v2-about">
          <div className="shell grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
            <Image
              src={nyckolasPhoto}
              alt="Nyckolas Mendes, fundador da ONZE"
              width={720}
              height={1225}
              className="aspect-[4/5] w-full max-w-sm rounded-[1.75rem] border border-line-strong/70 object-cover object-[50%_40%]"
            />
            <div>
              <p className="eyebrow">Quem faz</p>
              <h2
                id="v2-about"
                className="mt-3 font-display text-[clamp(1.7rem,3.5vw,2.5rem)] leading-tight font-semibold tracking-[-0.03em] text-fg"
              >
                Prazer, eu sou o Nyckolas. Fundador da ONZE.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                Cristão, casado e pai. Gestor de tráfego pago com experiência
                em Meta Ads, processos comerciais, automações e IA. Aqui você
                fala direto com quem faz — sem agência que some.
              </p>
              <a
                href="#cadastro"
                className="mt-7 inline-flex h-12 items-center rounded-full bg-brand px-7 text-sm font-semibold text-white shadow-[0_18px_44px_-14px_rgba(124,58,237,0.85)] transition-[background-color,transform] hover:bg-brand-strong active:scale-[0.98]"
              >
                Quero meu diagnóstico gratuito
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
