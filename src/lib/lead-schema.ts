import { z } from "zod";

const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

export const investmentRanges = [
  "Até R$ 5 mil/mês",
  "R$ 5 mil a R$ 15 mil/mês",
  "R$ 15 mil a R$ 50 mil/mês",
  "Acima de R$ 50 mil/mês",
  "Ainda não definido",
] as const;

const nameField = z
  .string()
  .trim()
  .min(2, "Informe seu nome.")
  .max(80, "Nome muito longo.");

const companyField = z
  .string()
  .trim()
  .min(2, "Informe o nome da empresa.")
  .max(120, "Nome da empresa muito longo.");

const emailField = z
  .string()
  .trim()
  .toLowerCase()
  .max(160, "E-mail muito longo.")
  .regex(emailPattern, "Informe um e-mail válido.");

const segmentField = z
  .string()
  .trim()
  .min(2, "Informe o nicho do negócio.")
  .max(80, "Nicho muito longo.");

// Aceita o WhatsApp como a pessoa digita — "(22) 99999-9999", "+55 22
// 99999-9999" — e normaliza para só dígitos com código do país, que é o
// formato que a automação e o link wa.me esperam.
export const whatsappField = z
  .string()
  .trim()
  .min(1, "Informe seu WhatsApp com DDD.")
  .max(30, "WhatsApp muito longo.")
  .transform((value) => value.replace(/\D/g, ""))
  .refine(
    (digits) => digits.length === 10 || digits.length === 11 || digits.length === 12 || digits.length === 13,
    "Informe um WhatsApp válido com DDD.",
  )
  .transform((digits) => (digits.length <= 11 ? `55${digits}` : digits));

// Honeypot: campo oculto que humanos não preenchem. Aceito pelo schema de
// propósito; a rota descarta a requisição em silêncio (202).
const honeypotField = z.string().max(500).optional().or(z.literal(""));

// Formulário rápido do início da página: contato + empresa + nicho.
export const quickLeadSchema = z.object({
  formType: z.literal("rapido"),
  name: nameField,
  email: emailField,
  whatsapp: whatsappField,
  company: companyField,
  segment: segmentField,
  website: honeypotField,
});

// Formulário completo do final da página (diagnóstico).
export const leadSchema = z.object({
  formType: z.literal("diagnostico").default("diagnostico"),
  name: nameField,
  email: emailField,
  whatsapp: whatsappField,
  company: companyField,
  segment: segmentField,
  goal: z
    .string()
    .trim()
    .min(10, "Descreva o objetivo principal em pelo menos 10 caracteres.")
    .max(800, "Descrição muito longa (máximo de 800 caracteres)."),
  investment: z.enum(investmentRanges).optional().or(z.literal("")),
  website: honeypotField,
});

export type QuickLeadInput = z.infer<typeof quickLeadSchema>;
export type LeadInput = z.infer<typeof leadSchema>;
export type LeadSubmission = QuickLeadInput | LeadInput;

export type LeadField = keyof LeadInput;
export type QuickLeadField = keyof QuickLeadInput;

export type FieldErrors = Partial<Record<LeadField, string>>;
export type QuickFieldErrors = Partial<Record<QuickLeadField, string>>;

function flatten<T extends string>(error: z.ZodError): Partial<Record<T, string>> {
  const errors: Partial<Record<T, string>> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !(key in errors)) {
      errors[key as T] = issue.message;
    }
  }
  return errors;
}

export function flattenIssues(error: z.ZodError<LeadInput>): FieldErrors {
  return flatten<LeadField>(error);
}

export function flattenQuickIssues(error: z.ZodError<QuickLeadInput>): QuickFieldErrors {
  return flatten<QuickLeadField>(error);
}

export function parseLead(input: unknown) {
  const result = leadSchema.safeParse(input);
  if (result.success) return { ok: true as const, data: result.data };
  return { ok: false as const, errors: flattenIssues(result.error) };
}

export function parseQuickLead(input: unknown) {
  const result = quickLeadSchema.safeParse(input);
  if (result.success) return { ok: true as const, data: result.data };
  return { ok: false as const, errors: flattenQuickIssues(result.error) };
}

// Ponto único de entrada da rota: os dois formulários caem no mesmo webhook,
// diferenciados pelo campo formType ("rapido" | "diagnostico").
export function parseLeadSubmission(input: unknown) {
  const formType =
    input && typeof input === "object" && "formType" in input
      ? (input as { formType?: unknown }).formType
      : undefined;
  return formType === "rapido" ? parseQuickLead(input) : parseLead(input);
}
