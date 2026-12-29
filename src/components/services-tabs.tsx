"use client";

import { useEffect, useRef, useState } from "react";
import { logos } from "@/content/logos";
import { lpsImage } from "@/content/img-lps";
import { criativosImage } from "@/content/img-criativos";
import { dashboardImage } from "@/content/img-dashboard";

// Seção de serviços em abas, inspirada na referência do Nyckolas:
// pílulas no topo, painel claro grande, título à esquerda, elementos
// flutuando no fundo (com parallax do mouse) e texto trocando embaixo.

type Bubble = {
  label: string;
  img?: string;
  imgClassName?: string;
  shape?: string;
  className?: string;
  style: React.CSSProperties;
  depth: number;
  delay: string;
};

type Service = {
  tab: string;
  titleTop: string;
  titleBottom: string;
  headline: string;
  text: string;
  bubbles: Bubble[];
  monitor?: boolean;
  collage?: boolean;
  dashboard?: boolean;
};

const services: Service[] = [
  {
    tab: "Tráfego Pago",
    titleTop: "Tráfego",
    titleBottom: "Pago",
    headline: "Anúncios nos maiores canais de aquisição.",
    text: "Meta Ads e Google Ads para atrair quem já procura o que você vende — com foco em retorno, não em curtida.",
    bubbles: [
      { label: "Meta", img: logos.meta, shape: "rounded-[2rem]", style: { left: "49%", top: "7%", width: 205, height: 82 }, depth: 30, delay: "0.4s" },
      { label: "Google Ads", img: logos.googleAds, shape: "rounded-[2rem]", style: { right: "4%", top: "24%", width: 235, height: 90 }, depth: 24, delay: "0.8s" },
      { label: "Instagram", img: logos.instagram, style: { left: "50%", top: "38%", width: 148, height: 148 }, depth: 16, delay: "0s" },
      { label: "Facebook", img: logos.facebook, style: { right: "7%", bottom: "7%", width: 104, height: 104 }, depth: 20, delay: "1.6s" },
      { label: "YouTube", img: logos.youtube, imgClassName: "scale-[1.9]", style: { left: "66%", bottom: "6%", width: 86, height: 86 }, depth: 26, delay: "2s" },
    ],
  },
  {
    tab: "Automação & CRM",
    titleTop: "Automação",
    titleBottom: "& CRM",
    headline: "Lead chegou, a conversa começa na hora.",
    text: "Mensagem automática no WhatsApp e organização dos contatos para nenhum cliente esfriar esperando resposta.",
    monitor: true,
    bubbles: [
      { label: "✆", className: "text-3xl text-emerald-500", style: { left: "46%", top: "6%", width: 78, height: 78 }, depth: 30, delay: "0s" },
      { label: "⚡", className: "text-3xl text-amber-500", style: { right: "3%", top: "8%", width: 72, height: 72 }, depth: 24, delay: "0.7s" },
      { label: "✓ Novo lead", shape: "rounded-full", className: "px-4 text-sm font-semibold text-emerald-600", style: { right: "5%", bottom: "7%", width: 132, height: 52 }, depth: 20, delay: "1.4s" },
    ],
  },
  {
    tab: "Criativos e LPs",
    titleTop: "Criativos e",
    titleBottom: "Landing Pages",
    headline: "Página e anúncio feitos para converter.",
    text: "Criativos que param o dedo e landing page direta ao ponto, transformando visita em cadastro.",
    collage: true,
    bubbles: [
      { label: "✎ Criativo que para o dedo", shape: "rounded-full", className: "px-4 text-sm font-semibold text-pink-600", style: { left: "45%", top: "5%", width: 218, height: 52 }, depth: 30, delay: "0s" },
      { label: "↗ LP que converte", shape: "rounded-full", className: "px-4 text-sm font-semibold text-emerald-600", style: { right: "4%", bottom: "6%", width: 178, height: 52 }, depth: 24, delay: "0.8s" },
    ],
  },
  {
    tab: "Dados & Acompanhamento",
    titleTop: "Dados &",
    titleBottom: "Acompanhamento",
    headline: "Você sabe onde cada real foi.",
    text: "Relatório claro e reunião de alinhamento: decisão com número na mão, sem achismo.",
    dashboard: true,
    bubbles: [
      { label: "📈 Leads gerados", shape: "rounded-full", className: "px-4 text-sm font-semibold text-emerald-600", style: { left: "45%", top: "5%", width: 172, height: 52 }, depth: 30, delay: "0s" },
      { label: "CPL sob controle", shape: "rounded-full", className: "px-4 text-sm font-semibold text-violet-600", style: { right: "4%", bottom: "6%", width: 188, height: 52 }, depth: 24, delay: "0.8s" },
    ],
  },
];

export function ServicesTabs() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  // Troca automática a cada 4,5s, pausa quando a pessoa interage.
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % services.length),
      4500,
    );
    return () => window.clearInterval(timer);
  }, [paused]);

  const service = services[active] ?? services[0]!;

  const onMouseMove = (event: React.MouseEvent) => {
    const rect = panelRef.current?.getBoundingClientRect();
    if (!rect) return;
    setParallax({
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    });
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setParallax({ x: 0, y: 0 });
      }}
    >
      <div
        role="tablist"
        aria-label="Serviços da ONZE"
        className="flex flex-wrap gap-2"
      >
        {services.map((item, index) => (
          <button
            key={item.tab}
            role="tab"
            aria-selected={index === active}
            onClick={() => setActive(index)}
            onMouseEnter={() => setActive(index)}
            className={`inline-flex h-11 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-all duration-300 ${
              index === active
                ? "border-brand-bright/70 bg-brand/20 text-fg shadow-[0_10px_30px_-12px_rgba(124,58,237,0.8)]"
                : "border-line bg-surface/60 text-muted hover:border-line-strong hover:text-fg"
            }`}
          >
            {index === active && (
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-light" />
            )}
            {item.tab}
          </button>
        ))}
      </div>

      <div
        ref={panelRef}
        onMouseMove={onMouseMove}
        className="relative mt-5 overflow-hidden rounded-[1.75rem] bg-[#f7f7f5] text-slate-900 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.7)]"
      >
        {/* Fundo animado: grade suave + brilho que segue o mouse */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.05)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(70%_80%_at_70%_40%,black,transparent)]"
        />
        <div
          aria-hidden="true"
          className="absolute h-96 w-96 rounded-full bg-violet-300/40 blur-3xl transition-transform duration-700 ease-out"
          style={{
            right: "4%",
            top: "-20%",
            transform: `translate(${parallax.x * 60}px, ${parallax.y * 60}px)`,
          }}
        />

        {/* Elementos flutuando */}
        <div key={`bubbles-${active}`} aria-hidden="true" className="absolute inset-0 hidden sm:block">
          {service.bubbles.map((bubble) => (
            <span
              key={bubble.label + bubble.delay}
              className={`bubble-float absolute flex items-center justify-center overflow-hidden bg-white shadow-[0_24px_50px_-20px_rgba(15,23,42,0.35)] ${bubble.shape ?? "rounded-full"} ${bubble.className ?? ""}`}
              style={{
                ...bubble.style,
                animationDelay: bubble.delay,
                translate: `${parallax.x * bubble.depth}px ${parallax.y * bubble.depth}px`,
              }}
            >
              {bubble.img ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={bubble.img}
                  alt={bubble.label}
                  className={`h-full w-full object-contain p-3 ${bubble.imgClassName ?? ""}`}
                />
              ) : (
                bubble.label
              )}
            </span>
          ))}
        </div>

        {service.monitor && (
          <div
            aria-hidden="true"
            className="tab-panel absolute top-1/2 right-[4%] hidden w-[46%] max-w-[560px] -translate-y-1/2 sm:block"
            style={{
              translate: `${parallax.x * 14}px ${parallax.y * 14}px`,
              transition: "translate 0.5s var(--ease-out-soft)",
            }}
          >
            <div className="monitor-float">
              <div className="rounded-[1.1rem] bg-slate-900 p-2.5 shadow-[0_40px_80px_-30px_rgba(15,23,42,0.55)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logos.crm}
                  alt=""
                  className="aspect-[4/3] w-full rounded-[0.65rem] object-cover object-top"
                />
              </div>
              <div className="mx-auto h-5 w-24 bg-slate-800 [clip-path:polygon(18%_0,82%_0,100%_100%,0_100%)]" />
              <div className="mx-auto h-2 w-44 rounded-full bg-slate-900/85" />
            </div>
          </div>
        )}

        {service.collage && (
          <div
            aria-hidden="true"
            className="tab-panel absolute top-1/2 right-[3%] hidden w-[50%] max-w-[600px] -translate-y-1/2 sm:block"
            style={{
              translate: `${parallax.x * 12}px ${parallax.y * 12}px`,
              transition: "translate 0.5s var(--ease-out-soft)",
            }}
          >
            <div className="relative">
              <div className="monitor-float overflow-hidden rounded-2xl shadow-[0_36px_70px_-28px_rgba(15,23,42,0.5)] [rotate:-2deg]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={lpsImage} alt="" className="aspect-[16/9] w-full object-cover" />
              </div>
              <div
                className="bubble-float absolute -bottom-10 -left-8 w-[52%] overflow-hidden rounded-2xl shadow-[0_30px_60px_-24px_rgba(15,23,42,0.55)] [rotate:3deg]"
                style={{ animationDelay: "1.2s" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={criativosImage} alt="" className="aspect-[4/3] w-full object-cover" />
              </div>
            </div>
          </div>
        )}

        {service.dashboard && (
          <div
            aria-hidden="true"
            className="tab-panel absolute top-1/2 left-[44%] hidden w-[54%] max-w-[640px] -translate-y-1/2 sm:block"
            style={{
              translate: `${parallax.x * 12}px ${parallax.y * 12}px`,
              transition: "translate 0.5s var(--ease-out-soft)",
            }}
          >
            <div className="monitor-float overflow-hidden rounded-2xl shadow-[0_36px_70px_-28px_rgba(15,23,42,0.55)] [rotate:1.5deg]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={dashboardImage} alt="" className="aspect-[1000/621] w-full object-contain" />
            </div>
          </div>
        )}

        <div
          key={active}
          className="tab-panel relative flex min-h-[340px] flex-col justify-center p-8 sm:min-h-[400px] sm:p-12"
        >
          <h3 className="max-w-[44%] font-display text-[clamp(1.9rem,4vw,3.1rem)] leading-[1.05] font-medium tracking-[-0.03em]">
            {service.titleTop}
            <span className="block bg-gradient-to-r from-brand to-pink-500 bg-clip-text font-semibold text-transparent">
              {service.titleBottom}
            </span>
          </h3>
        </div>
      </div>

      <div key={`text-${active}`} className="tab-panel mt-7 grid gap-3 md:grid-cols-2 md:gap-10">
        <p className="font-display text-xl leading-snug font-medium text-fg sm:text-2xl">
          {service.headline}
        </p>
        <p className="max-w-xl text-[0.9375rem] leading-relaxed text-muted sm:text-base">
          {service.text}
        </p>
      </div>
    </div>
  );
}
