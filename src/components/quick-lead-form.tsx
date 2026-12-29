"use client";

import { useId, useRef, useState } from "react";
import {
  parseQuickLead,
  type QuickFieldErrors,
} from "@/lib/lead-schema";
import { track } from "@/lib/analytics";
import {
  AlertIcon,
  ArrowUpRight,
  BuildingIcon,
  CheckIcon,
  MailIcon,
  PhoneIcon,
  ShieldIcon,
  TagIcon,
  UserIcon,
} from "@/components/icons";
import { InstagramButton } from "@/components/instagram-button";

type Status = "idle" | "sending" | "sent" | "unconfigured" | "error";

type FormValues = {
  name: string;
  email: string;
  whatsapp: string;
  company: string;
  segment: string;
  website: string;
};

const INITIAL_VALUES: FormValues = { name: "", email: "", whatsapp: "", company: "", segment: "", website: "" };

function inputClass(invalid: boolean) {
  return [
    "w-full rounded-xl border bg-ink/85 py-3 pr-3.5 pl-10 text-[0.9375rem] text-fg",
    "placeholder:text-muted-dim/65 transition-[border-color,background-color,box-shadow] duration-200",
    "focus:bg-ink focus:outline-none focus:ring-2",
    invalid
      ? "border-red-400/75 focus:border-red-400 focus:ring-red-400/20"
      : "border-line hover:border-line-strong focus:border-brand-bright focus:ring-brand/25",
  ].join(" ");
}

// Formulário rápido do início da página: nome, e-mail, WhatsApp, empresa e nicho. Envia para a
// mesma rota/webhook do formulário de diagnóstico, com formType "rapido".
export function QuickLeadForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const startedRef = useRef(false);
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<QuickFieldErrors>({});
  const [notice, setNotice] = useState("");
  const uid = useId();
  const fieldId = (name: string) => `${uid}-${name}`;

  const markStart = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    track("form_start", { form: "rapido" });
  };

  function updateField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    markStart();
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key as keyof QuickFieldErrors]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof QuickFieldErrors];
        return next;
      });
    }
    if (status === "error" || status === "unconfigured") {
      setStatus("idle");
      setNotice("");
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const parsed = parseQuickLead({ formType: "rapido", ...values });
    if (!parsed.ok) {
      setErrors(parsed.errors);
      setStatus("idle");
      setNotice("");
      const firstKey = Object.keys(parsed.errors)[0];
      if (firstKey) {
        formRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
      }
      return;
    }

    setErrors({});
    setNotice("");
    setStatus("sending");

    try {
      const response = await fetch("/api/diagnostico", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        code?: string;
      };

      if (response.ok && data.ok) {
        setStatus("sent");
        startedRef.current = false;
        track("form_submit_success", { form: "rapido" });
        return;
      }

      if (data.code === "INTEGRATION_NOT_CONFIGURED") {
        setStatus("unconfigured");
        setNotice(data.message ?? "O envio ainda não está conectado a um canal de recebimento.");
        track("form_submit_error", { form: "rapido", reason: "not_configured" });
        return;
      }

      setStatus("error");
      setNotice(data.message ?? "Não foi possível enviar agora. Tente novamente.");
      track("form_submit_error", { form: "rapido", reason: String(response.status) });
    } catch {
      setStatus("error");
      setNotice("Falha de conexão. Verifique sua internet e tente novamente.");
      track("form_submit_error", { form: "rapido", reason: "network" });
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-brand/35 bg-gradient-to-b from-brand/[0.11] via-surface/90 to-ink-raised p-6 text-center sm:p-8">
        <span className="mx-auto grid size-12 place-items-center rounded-2xl border border-brand/40 bg-brand/20 text-brand-light">
          <CheckIcon size={22} />
        </span>
        <h2 className="mt-4 font-display text-xl font-semibold tracking-[-0.025em] text-fg">
          Cadastro recebido, {values.name.trim().split(" ")[0]}.
        </h2>
        <p className="mx-auto mt-2 max-w-md text-[0.875rem] leading-relaxed text-muted">
          Já registramos seu contato, a empresa{" "}
          <span className="font-medium text-fg">{values.company}</span> e o nicho{" "}
          <span className="font-medium text-fg">{values.segment}</span>. Você vai
          receber uma mensagem automática no seu WhatsApp. Enquanto isso, me
          acompanha no Instagram.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <InstagramButton form="rapido" className="w-full sm:w-auto" />
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-label="Cadastro rápido"
      className="rounded-2xl border border-line-strong/70 bg-surface/70 p-5 text-left shadow-[0_30px_70px_-35px_rgba(0,0,0,0.9)] backdrop-blur-md sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-lg font-semibold tracking-[-0.025em] text-fg">
          Diagnóstico rápido e gratuito
        </h2>
        <p className="text-[0.75rem] text-muted-dim">Leva menos de 1 minuto</p>
      </div>
      <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted">
        Deixe seu contato, a empresa e o nicho do negócio. A ONZE te chama com os próximos passos.
      </p>

      <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
        <QuickField
          label="Seu nome"
          htmlFor={fieldId("name")}
          error={errors.name}
        >
          <div className="relative">
            <UserIcon size={15} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-dim" />
            <input
              id={fieldId("name")}
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(e) => updateField("name", e.target.value)}
              onFocus={markStart}
              placeholder="Seu nome"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${fieldId("name")}-error` : undefined}
              className={inputClass(Boolean(errors.name))}
            />
          </div>
        </QuickField>

        <QuickField
          label="WhatsApp com DDD"
          htmlFor={fieldId("whatsapp")}
          error={errors.whatsapp}
        >
          <div className="relative">
            <PhoneIcon size={15} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-dim" />
            <input
              id={fieldId("whatsapp")}
              name="whatsapp"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={values.whatsapp}
              onChange={(e) => updateField("whatsapp", e.target.value)}
              onFocus={markStart}
              placeholder="(22) 99999-9999"
              aria-invalid={Boolean(errors.whatsapp)}
              aria-describedby={errors.whatsapp ? `${fieldId("whatsapp")}-error` : undefined}
              className={inputClass(Boolean(errors.whatsapp))}
            />
          </div>
        </QuickField>

        <div className="sm:col-span-2">
          <QuickField
            label="Seu e-mail"
            htmlFor={fieldId("email")}
            error={errors.email}
          >
            <div className="relative">
              <MailIcon size={15} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-dim" />
              <input
                id={fieldId("email")}
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => updateField("email", e.target.value)}
                onFocus={markStart}
                placeholder="voce@empresa.com.br"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? `${fieldId("email")}-error` : undefined}
                className={inputClass(Boolean(errors.email))}
              />
            </div>
          </QuickField>
        </div>

        <QuickField
          label="Nome da empresa"
          htmlFor={fieldId("company")}
          error={errors.company}
        >
          <div className="relative">
            <BuildingIcon size={15} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-dim" />
            <input
              id={fieldId("company")}
              name="company"
              type="text"
              autoComplete="organization"
              value={values.company}
              onChange={(e) => updateField("company", e.target.value)}
              onFocus={markStart}
              placeholder="Nome da sua empresa"
              aria-invalid={Boolean(errors.company)}
              aria-describedby={errors.company ? `${fieldId("company")}-error` : undefined}
              className={inputClass(Boolean(errors.company))}
            />
          </div>
        </QuickField>

        <QuickField
          label="Nicho do negócio"
          htmlFor={fieldId("segment")}
          error={errors.segment}
        >
          <div className="relative">
            <TagIcon size={15} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-dim" />
            <input
              id={fieldId("segment")}
              name="segment"
              type="text"
              value={values.segment}
              onChange={(e) => updateField("segment", e.target.value)}
              onFocus={markStart}
              placeholder="Ex.: clínica, loja, serviços"
              aria-invalid={Boolean(errors.segment)}
              aria-describedby={errors.segment ? `${fieldId("segment")}-error` : undefined}
              className={inputClass(Boolean(errors.segment))}
            />
          </div>
        </QuickField>
      </div>

      {/* Honeypot: oculto para humanos, ignorado por leitores de tela */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor={fieldId("website")}>Não preencha este campo</label>
        <input
          id={fieldId("website")}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => setValues((prev) => ({ ...prev, website: e.target.value }))}
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="group relative mt-4 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-brand px-7 text-sm font-semibold text-white shadow-[0_18px_44px_-14px_rgba(124,58,237,0.85)] transition-[background-color,transform] duration-200 hover:bg-brand-strong active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? (
          <>
            <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            <span>Enviando cadastro…</span>
          </>
        ) : (
          <>
            <span>Quero escalar meu negócio</span>
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </>
        )}
      </button>

      <div className="mt-3.5 flex items-start gap-2.5 text-[0.6875rem] leading-relaxed text-muted-dim">
        <ShieldIcon size={14} className="mt-0.5 shrink-0 text-brand-light/75" />
        <p>Usamos seus dados apenas para responder a este contato. Nada de spam ou venda de dados.</p>
      </div>

      <div aria-live="polite" role="status">
        {status === "unconfigured" || status === "error" ? (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-400/35 bg-amber-400/[0.08] px-4 py-3 text-[0.75rem] leading-relaxed text-amber-200">
            <AlertIcon size={16} className="mt-0.5 shrink-0 text-amber-300" />
            <p>{notice}</p>
          </div>
        ) : null}
      </div>
    </form>
  );
}

function QuickField({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-[0.75rem] font-medium text-fg/90">
        {label} <span className="text-brand-light">*</span>
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="mt-1.5 flex items-center gap-1.5 text-[0.6875rem] text-red-300">
          <AlertIcon size={12} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}
