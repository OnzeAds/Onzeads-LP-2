"use client";

import { InstagramIcon } from "@/components/icons";
import { track } from "@/lib/analytics";

// Depois do cadastro a pessoa já recebe a mensagem automática no WhatsApp,
// então o passo final direciona para o Instagram do Nyckolas.
export function InstagramButton({
  form,
  className = "",
}: {
  form: "rapido" | "diagnostico";
  className?: string;
}) {
  return (
    <a
      href="https://www.instagram.com/nyckolas_lopes/"
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("instagram_click", { form })}
      className={`inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#feda75] via-[#d62976] to-[#962fbf] px-7 text-sm font-semibold text-white shadow-[0_18px_42px_-14px_rgba(214,41,118,0.7)] transition-[filter,transform] duration-200 hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d62976] ${className}`}
    >
      <InstagramIcon size={19} />
      Seguir @nyckolas_lopes no Instagram
    </a>
  );
}
