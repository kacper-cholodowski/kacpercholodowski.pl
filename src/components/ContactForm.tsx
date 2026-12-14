"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { contactOptions } from "@/content/site";
import { PLAN_EVENT } from "./PlanLink";

type Status = "idle" | "sending" | "success" | "error";
type Errors = Partial<Record<"name" | "email" | "goal" | "form" | "message" | "consent", string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [form, setForm] = useState("");
  const startedAt = useRef<number>(0);

  useEffect(() => {
    startedAt.current = Date.now();
    const onPlan = (e: Event) => setForm((e as CustomEvent<string>).detail);
    window.addEventListener(PLAN_EVENT, onPlan);
    return () => window.removeEventListener(PLAN_EVENT, onPlan);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;

    const next: Errors = {};
    if (!data.name?.trim() || data.name.trim().length < 2) next.name = "Podaj swoje imię.";
    if (!emailRe.test(data.email ?? "")) next.email = "Podaj poprawny adres e-mail.";
    if (!data.goal) next.goal = "Wybierz cel.";
    if (!data.form) next.form = "Wybierz formę współpracy.";
    if (!data.message?.trim() || data.message.trim().length < 10) next.message = "Napisz kilka słów o sobie (min. 10 znaków).";
    if (!data.consent) next.consent = "Zgoda jest potrzebna, żebym mógł odpowiedzieć.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`);
      first?.focus();
      return;
    }

    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/kontakt.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, startedAt: startedAt.current }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || "Nie udało się wysłać wiadomości.");
      setStatus("success");
      (e.target as HTMLFormElement).reset();
      setForm("");
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Nie udało się wysłać wiadomości.");
    }
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-2 text-sm text-[#e6a796]">
        {errors[k]}
      </p>
    ) : null;

  const labelCls = "mb-2.5 block text-[0.78rem] font-semibold text-bone/90";

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="ok"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="status"
            className="flex min-h-[26rem] flex-col items-start justify-center rounded-lg border border-sage/30 bg-forest/40 p-8 sm:p-10"
          >
            <CheckCircle2 className="h-10 w-10 text-sage" strokeWidth={1.4} aria-hidden />
            <h3 className="mt-6 font-display text-2xl font-bold tracking-[-0.03em]">Dziękuję za wiadomość!</h3>
            <p className="mt-3 max-w-sm leading-relaxed text-bone/70">
              Zapoznam się z Twoją wiadomością i odezwę się do Ciebie, żeby omówić szczegóły współpracy.
            </p>
            <button type="button" onClick={() => setStatus("idle")} className="btn btn-ghost-light mt-8">
              Wyślij kolejną wiadomość
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={onSubmit}
            noValidate
            aria-describedby={serverError ? "form-error" : undefined}
            className="grid gap-x-5 gap-y-4 lg:gap-y-6 sm:grid-cols-2"
          >
            <div>
              <label htmlFor="name" className={labelCls}>Jak masz na imię?</label>
              <input id="name" name="name" autoComplete="given-name" className="field" placeholder="Imię" maxLength={80}
                aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
              {err("name")}
            </div>
            <div>
              <label htmlFor="email" className={labelCls}>Adres e-mail</label>
              <input id="email" name="email" type="email" inputMode="email" autoComplete="email" className="field" placeholder="twoj@email.pl" maxLength={120}
                aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
              {err("email")}
            </div>
            <div>
              <label htmlFor="phone" className={labelCls}>Numer telefonu <span className="font-normal text-bone/40">(opcjonalnie)</span></label>
              <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className="field" placeholder="+48" maxLength={20} />
            </div>
            <div>
              <label htmlFor="goal" className={labelCls}>Co chcesz osiągnąć?</label>
              <select id="goal" name="goal" defaultValue="" className="field" aria-invalid={!!errors.goal} aria-describedby={errors.goal ? "goal-error" : undefined}>
                <option value="" disabled>Wybierz cel</option>
                {contactOptions.goals.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
              {err("goal")}
            </div>
            <div className="sm:col-span-2">
              <fieldset>
                <legend className={labelCls.replace("block ", "")}>Jaka forma współpracy Cię interesuje?</legend>
                <div className="mt-1 flex flex-wrap gap-2">
                  {contactOptions.forms.map((f) => (
                    <label key={f} className="cursor-pointer">
                      <input type="radio" name="form" value={f} checked={form === f} onChange={() => setForm(f)} className="peer sr-only" />
                      <span className="inline-flex rounded-[5px] border border-bone/15 bg-bone/[0.03] px-4 py-2.5 text-[0.82rem] text-bone/75 transition-colors peer-checked:border-sage peer-checked:bg-sage peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sage hover:border-bone/50">
                        {f === "Treningi personalne – stała współpraca" ? "Pakiet lub stała współpraca" : f}
                      </span>
                    </label>
                  ))}
                </div>
                {err("form")}
              </fieldset>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className={labelCls}>Opowiedz mi krótko o sobie</label>
              <textarea id="message" name="message" rows={4} className="field resize-none" maxLength={3000}
                placeholder="Chcę schudnąć około 10 kg. Do tej pory ćwiczyłam sporadycznie i mogę trenować dwa razy w tygodniu po pracy."
                aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />
              {err("message")}
            </div>

            {/* Pułapka na boty – niewidoczna dla ludzi */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor="company">Firma</label>
              <input id="company" name="company" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="sm:col-span-2">
              <label className="flex cursor-pointer items-start gap-3 text-[0.75rem] leading-relaxed text-bone/60">
                <input type="checkbox" name="consent" value="tak" className="mt-1 h-4 w-4 shrink-0 accent-[#BAD3BD]" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "consent-error" : undefined} />
                <span>
                  Wyrażam zgodę na przetwarzanie moich danych w celu odpowiedzi na wiadomość. Szczegóły w{" "}
                  <a href="/polityka-prywatnosci" className="underline underline-offset-4 hover:text-bone">polityce prywatności</a>.
                </span>
              </label>
              {err("consent")}
            </div>

            <div className="flex flex-col gap-4 sm:col-span-2">
              <button type="submit" disabled={status === "sending"} className="btn btn-sage min-w-[13rem] disabled:cursor-wait disabled:opacity-70">
                {status === "sending" ? (
                  <>Wysyłanie <Loader2 className="h-4 w-4 animate-spin" /></>
                ) : (
                  <>Wyślij wiadomość <ArrowUpRight className="h-4 w-4" strokeWidth={2} /></>
                )}
              </button>
              <div aria-live="polite">
                {status !== "error" && <p className="text-[0.72rem] text-muted">Wysłanie formularza do niczego nie zobowiązuje.</p>}
                {status === "error" && (
                  <p id="form-error" className="flex items-start gap-2 text-sm text-[#e6a796]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    <span>{serverError} Spróbuj ponownie lub napisz na Instagramie.</span>
                  </p>
                )}
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
