"use client";

import { WhatsAppIcon } from "@/components/icons";
import { track } from "@/lib/analytics";

// Número que recebe as conversas, definido no ambiente da Vercel como
// NEXT_PUBLIC_WHATSAPP_NUMBER (só dígitos, com DDD; ex.: 5522999999999).
// Sem o número configurado o botão simplesmente não aparece — nada de link
// quebrado ou número inventado na página.
const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

export function whatsappHref(name?: string, segment?: string, company?: string) {
  if (WHATSAPP_NUMBER.length < 10) return null;
  const intro = name?.trim() ? `Olá! Sou ${name.trim()}` : "Olá!";
  const fromCompany = company?.trim() ? `, da empresa ${company.trim()}` : "";
  const niche = segment?.trim() ? `, do nicho de ${segment.trim()}` : "";
  const message = `${intro}${fromCompany}${niche}. Acabei de me cadastrar no site da ONZE e quero falar sobre tráfego pago para o meu negócio.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function WhatsAppButton({
  name,
  segment,
  company,
  form,
  className = "",
}: {
  name?: string;
  segment?: string;
  company?: string;
  form: "rapido" | "diagnostico";
  className?: string;
}) {
  const href = whatsappHref(name, segment, company);
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("whatsapp_click", { form })}
      className={`inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-[#25d366] px-7 text-sm font-semibold text-[#062e1a] shadow-[0_18px_42px_-14px_rgba(37,211,102,0.65)] transition-[filter,transform] duration-200 hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25d366] ${className}`}
    >
      <WhatsAppIcon size={19} />
      Chamar a ONZE no WhatsApp
    </a>
  );
}

// Botão flutuante sempre visível no canto da página, além do botão que
// aparece depois do cadastro. Mensagem genérica, sem presumir cadastro.
export function FloatingWhatsAppButton() {
  if (WHATSAPP_NUMBER.length < 10) return null;
  const message =
    "Olá! Vim pelo site da ONZE e quero falar sobre tráfego pago para o meu negócio.";
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chamar a ONZE no WhatsApp"
      onClick={() => track("whatsapp_click", { form: "flutuante" })}
      className="fixed right-5 bottom-5 z-50 inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#25d366] px-5 text-sm font-semibold text-[#062e1a] shadow-[0_18px_42px_-12px_rgba(37,211,102,0.75)] transition-[filter,transform] duration-200 hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25d366] sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon size={24} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
